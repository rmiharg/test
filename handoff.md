# PS4 14.04 Jailbreak — Developer Handoff

**Repo**: `rmiharg/test` → https://rmiharg.github.io/test/
**Firmware**: 14.04 (kernel-only security update, 2026-12-03)
**Version**: v=23 (commit 88aebc3)
**Status**: WebKit RCE groom tuning — kernel chain untested pending groom landing

---

## Exploit Chain

```
WebKit RCE (SSV type confusion)
    → SIDT kernel base leak
        → kevent-based kernel R/W
            → afterglow kernel patching
                → GoldHEN/HEN payload load
                    → SceShellCore + SceShellUI userland patches
```

Each stage hands off to the next. The WebKit RCE must land first — everything downstream depends on it.

---

## Architecture

### File Map

| File | Lines | Role |
|---|---|---|
| `index.html` | — | Landing page. Picks payload (HEN/GoldHEN), forwards params to `jb.html` |
| `launch.js` | — | Builds URL params for `jb.html`. Sets `mem=5`, `kevent=1` |
| `jb.html` | — | Run page. Loads `jb.js` (v=23) |
| `jb.js` | 1776 | **Orchestrator**. Retry loop (50 attempts), KASLR defeat, kernel scan, afterglow dispatch, payload load |
| `core.js` | 1773 | **WebKit RCE**. SSV groom, type confusion, carrier management, addrof/fakeobj primitives |
| `ps4_offsets.js` | 801 | Offset tables for all supported firmwares (11.00 → 14.04). WebKit gadgets, kernel data, shellcore/shellui patches |
| `kbase_leak.js` | 495 | SIDT-based KASLR defeat. Leaks kernel .text base from IDT |
| `afterglow.js` | 2627 | Kernel exploit stage. UAF → kevent pipe R/W → kernel patching |
| `hx_kevent.js` | 147 | kevent primitive setup |
| `sp_hx_krw.js` | 167 | Kernel read/write helpers |
| `sp_hx_tables.js` | 145 | Kernel data structure tables |
| `hx_path.js` | 542 | Kernel path resolution |
| `mem.js` | 913 | Heap profiling / memory management |
| `int64.js` | 120 | 64-bit integer arithmetic for JS |

### Binary Payloads

| File | Purpose |
|---|---|
| `hen.bin` | PS4-HEN payload (stock) |
| `goldhen.bin` | GoldHEN payload |
| `patchset-1404.bin` | Kernel patchset for 14.04 (used by afterglow) |
| `patchset-*.bin` | Kernel patchsets for other firmwares |

---

## Stage 1: WebKit RCE (`core.js`)

### Technique: SSV (Structured Serialization Value) Type Confusion

The exploit abuses WebKit's structured clone deserialization through `history.replaceState` / `history.state`:

1. **Build filler graph** — `buildAndStoreGraph()` creates an array of 0xfffd objects pushed into `history.replaceState`. The filler is plain objects (`{ __f: b }`), NOT BigInts — PS4 14.04's structured clone throws on BigInt deserialization.

2. **Groom holes** — `runGroomAndLoad()` allocates Array butterflies in JSValue Gigacage (`new Array(slots)` filled with doubles), then frees them by setting `.length = 0` and triggering GC. This leaves holes in bmalloc's large-object freelist.

3. **Clone into hole** — `history.state` deserializes the SSV graph. The clone's outer-array butterfly lands in one of the freed holes, achieving type confusion.

4. **Validate** — Composition state checked: length must equal `EXPECTED_LENGTH` (0x50001). Mismatches (-1 = threw, 2 = miss, 3 = length/header wrong) trigger retry.

### Critical Parameters (mem5-run47 profile)

These are tuned from the reference implementation's working run47 config:

```javascript
{
  name: "mem5-run47",
  slots:   8700000,   // carrier array size (JSValue Gigacage)
  drain:   16,        // number of drain arrays
  drainsz: 0x4000,    // drain array element count
  slab:    0x290000,  // slab allocation size
  bfly:    0x60000,   // butterfly hole size — MUST match clone butterfly
  sep:     0x10000,   // separator between holes
  early:   0x60000,   // early-free hole size
  guard:   0x50000,   // guard allocation size
  pred:    0x50000,   // predecessor size
  final:   0x80010,   // final allocation size
}
```

**Why these sizes matter**: The clone's outer-array butterfly is ~384KB. If holes are smaller (previous mem5 had bfly=0x30000 = 192KB), the butterfly never lands. The reference uses 0x60000+ holes with 8.7M-slot carriers to get enough coverage.

### Pool Alignment

| Object | Pool | Why |
|---|---|---|
| Array butterfly (holes) | JSValue Gigacage | `new Array(n)` butterfly lives here |
| SSV clone butterfly | JSValue Gigacage | Deserialized outer array → same pool |
| ArrayBuffer backing | fastMalloc | WRONG pool — don't use for holes |
| String backing | fastMalloc | WRONG pool — don't use for holes |

This is the single most important thing to understand about the groom. Holes must be in the same bmalloc pool as the target allocation.

---

## Stage 2: KASLR Defeat (`kbase_leak.js`)

SIDT instruction leaks the IDT base from userland. The IDT lives at a known offset from kernel .text, so:

```
kernel_base = idt_base - k_idt_rsvd
```

For 14.04: `k_idt_rsvd = 0x1c1d40`

The `kevent=1` URL parameter skips the dead afterglow UAF spray path and goes straight to the kevent-based approach (the UAF spray's pipe/dup primitives are broken on 14.04).

---

## Stage 3: Kernel R/W (`afterglow.js`, `hx_kevent.js`, `sp_hx_krw.js`)

Afterglow provides its own kernel exploit stage using kevent pipes:

1. Establishes kernel read/write primitives through kevent descriptor manipulation
2. Walks kernel structures to find current process
3. Patches kernel security checks in-place

This stage is self-contained — it carries its own patchset (`patchset-1404.bin`) and does not use the host's kernel patching path.

---

## Stage 4: Payload + Userland Patches

After kernel patching, GoldHEN/HEN loads and applies userland patches using offsets from `ps4_offsets.js`:

### SceShellCore (20 patches)
- `app_installer` — Allow unsigned app installation
- `check_system_version` / `check_title_system_update` — Bypass firmware version checks
- `sceKernelIsGenuineCEX` ×4 — Bypass retail console authenticity checks
- `nidf_libSceDipsw` ×4 — Debug flag manipulation
- `enable_fpkg` — Enable fake package installation
- `fake_free` — Fake free space reporting for pkg install
- `pkg_installer` — Package installer patches
- `enable_data_mount` / `enable_psvr` / `ext_hdd` — Hardware feature enables
- `debug_trophies` / `disable_screenshot` — Debug features

### SceShellUI (4 patches)
- `sblRcMgrIsAllowDebugMenu` — Enable debug settings menu
- `sblRcMgrIsStoreMode` — Store mode bypass
- `CreateUserForIDU` — IDU user creation
- `remote_play_menu` — Remote play menu patch

### Proc Struct
- `p_comm` at offset 0x454
- `path` at offset 0x474

**All shellcore/shellui addresses are carried from 14.02 and UNVERIFIED on 14.04.** Sony rarely moves userland between minor firmware bumps, but if any patch silently fails at runtime, a shifted address is the first thing to check.

---

## URL Parameters

| Param | Default | Purpose |
|---|---|---|
| `mem` | 5 | Heap profile selector |
| `kevent` | 1 | Use kevent path (skip dead UAF spray) |
| `attempts` | 50 | Max groom retry count |
| `log` | 1 | Enable console logging |
| `exploit` | run | Set to `run` to arm the chain |
| `payload` | — | Payload binary name (e.g. `hen.bin`) |
| `mode` | — | `goldhen` for GoldHEN path |
| `afterglow` | — | `1` = run afterglow, `probe` = dry run, `done` = post-run |
| `kbase` | — | Override kernel base (hex) |
| `idt` | — | Override IDT base (hex) |
| `verbose` | — | Extra diagnostic output |

### Test URL

```
https://rmiharg.github.io/test/jb.html?mem=5&kevent=1
```

Or use the landing page: `https://rmiharg.github.io/test/`

---

## What Works

- Offset table complete for 14.04 (webkit gadgets, kernel data, shellcore, shellui, proc)
- SSV graph builds without throwing (BigInt removed, plain objects used)
- Groom sizes tuned to reference's working run47 parameters
- Pool alignment correct (Array holes in JSValue Gigacage)
- 50-attempt retry loop with GC pressure between attempts
- SIDT leak path ready
- Afterglow + kevent kernel stage present with 14.04 patchset
- HEN + GoldHEN payloads present

## What's Pending

- **Groom landing** — v=22 had correct sizes but hasn't been confirmed on hardware yet. If composition still misses after 50 attempts, the butterfly size or hole count may need further tuning.
- **Full chain test** — WebKit RCE → SIDT → kevent → kernel patch → payload. No end-to-end run yet.
- **Shellcore/shellui verification** — Patch addresses carried from 14.02, not independently verified on 14.04 userland binaries. If HEN loads but features don't enable, dump SceShellCore and check these RVAs.
- **14.04-specific HEN payload** — `hen.bin` / `goldhen.bin` may need recompilation with 14.04 offsets baked in (the kpayload offset table in ps4_offsets.js is ready for this).

---

## Commit History (this development cycle)

```
88aebc3 add full shellcore/shellui/proc offsets for 14.04, v=23
801a170 fix groom sizes: use reference run47 tuned parameters, v=22
f3d8202 fix placement-throw: replace BigInt filler with plain objects for 14.04 SSV
be051ba add 14.04 kernel data offsets: k_idt_rsvd, sysctl, prison0, rootvnode, stubs, v=20
4148b94 rewrite groom: Array holes in JSValue Gigacage, async GC+clone pattern, v=19
c3d54b0 mem5: restore mem3 groom sizes with 8K carrier, v=18
9ad8cf4 switch to mem=5, carrier 250K→8K slots, v=17
b39c7b3 reduce attempts 24→8, retry delay 50ms→1500ms, v=16
5e3196e fix placement-throw: close MessageChannel ports after transfers, v=15
```

## Key Bugs Fixed

| Version | Symptom | Root Cause | Fix |
|---|---|---|---|
| v=20 | placement-throw on every attempt | BigInt in filler graph — PS4 14.04 structured clone throws on BigInt deserialization | Replace with plain objects `{ __f: b }` |
| v=21 | composition-length-mismatch on every attempt | Groom holes too small (bfly=0x30000) — clone butterfly needs ~384KB, holes were 192KB | Rewrite mem5 profile to reference's run47 params (bfly=0x60000+) |
| v=15 | placement-throw (port close order) | MessageChannel ports closed before transfer completed | Close after transfers |
| v=19 | Groom never lands (wrong pool) | ArrayBuffer holes live in fastMalloc, clone butterfly lives in JSValue Gigacage | Rewrite to Array-based holes |

---

## Reference Implementation

The tuning source for all groom parameters is at:
`/14.04-Webkit-Testing-main/` (not in this repo)

Key file: `launch.js` — contains the `g=` URL overrides that define the working run47 configuration. Our mem5-run47 profile mirrors these exactly.
