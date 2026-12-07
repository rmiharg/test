export const PS4 = {
  "11.00": {
    fw_status: "state=proven step4q=90/0 reboot=0 kernel_rvas=5/5-vs-dump",

    k_idt_rsvd: 0x2d2430,

    wk_expm1_builtin: 0x2193f30,

    wk_JSFunction_m_function: 0x28,

    wk_CSSFontFace_vtable: 0x3627aa8,

    wk___imp___error: 0x36e1c68,
    k__error: 0x3370,
    wk___imp_strerror: 0x36e1c98,
    c_strerror: 0x10d00,

    wk_POP_RDI_RET: 0x357a0,
    wk_POP_RAX_RET: 0x4e6a9,

    wk_MOV_RDI_RSI_30_CALL: 0x24dae58,

    wk_POP_RAX_MOV_RAX_JMP_18: 0x11d5d53,

    wk_PUSH_RBP_MOV_RBP_RSP_10: 0x2f1890,

    wk_MOV_RDI_RAX_8_CALL_20: 0x41a81,

    wk_MOV_RDX_RAX_18_CALL_10: 0x90ffe6,

    wk_PUSH_RDX_POP_RSP_RET: 0x1cc607a,

    wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x97db,
    wk_LEAVE_RET: 0x31f9d,

    wk_POP_RSI_RET: 0x249e2,
    wk_POP_RDX_RET: 0x10d11,
    wk_POP_RCX_RET: 0x71617,

    wk_POP_R8_RET: 0xe53a2,
    wk_POP_R9_RET: 0x6403a1,

    pivot_view_sp: 0x18,

    wk_ArrayBuffer_m_impl: 0x10,

    wk_ArrayBuffer_m_contents_m_data: 0x10,

    k_getpid: 0x1b280,

    k_scan_stage1: 0x40000,
    k_scan_stage2: 0x60000,

    k_evf_cv: 0x7fc26f,
    k_sysent_661: 0x1109350,
    k_jmp_rsi: 0x71a21,
  },

  "11.50": {
    fw_status:
      "state=proven step4q=90/0 reboot=0 webkit=step7-20/20-x2 " +
      "kernel_rvas=untested-vs-dump kstr_residue=0x318",

    wk_expm1_builtin: 0x2587bd0,
    wk_JSFunction_m_function: 0x28,

    wk_POP_RDI_RET: 0x2445241,
    wk_POP_RSI_RET: 0x2503c9e,
    wk_POP_RDX_RET: 0x24cfa22,
    wk_POP_RCX_RET: 0x24c7ebf,
    wk_POP_RAX_RET: 0x2554e3f,
    wk_POP_R8_RET: 0x23bb4bd,
    wk_POP_R9_RET: 0x1c2cda1,
    wk_LEAVE_RET: 0x23c3790,
    wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x2445d1a,

    wk_MOV_RDI_RSI_30_CALL: 0x29609f8,
    wk_POP_RAX_MOV_RAX_JMP_18: 0x1c8bbc3,
    wk_PUSH_RBP_MOV_RBP_RSP_10: 0x1645270,
    wk_MOV_RDI_RAX_8_CALL_20: 0x1e3f795,
    wk_MOV_RDX_RAX_18_CALL_10: 0x1dea16a,
    wk_PUSH_RDX_POP_RSP_RET: 0x2abe00a,

    pivot_view_sp: 0x38,
    wk_ArrayBuffer_m_impl: 0x10,
    wk_ArrayBuffer_m_contents_m_data: 0x10,

    wk___imp___error: 0x3cbcc98,
    k__error: 0x183c0,

    wk___imp_pthread_create: 0x3cbdbb8,
    k_pthread_create: 0xa1d0,

    k_stubs: {
      3: 0x2c170,
      4: 0x2b8d0,
      5: 0x2b970,
      6: 0x2d620,
      20: 0x2cb70,
      23: 0x2b6f0,
      24: 0x2d5e0,
      25: 0x2b4d0,
      30: 0x2c9d0,
      54: 0x2cff0,
      92: 0x2b650,
      97: 0x2d050,
      98: 0x2b5f0,
      104: 0x2d380,
      105: 0x2b490,
      106: 0x2d480,
      118: 0x2b2f0,
      135: 0x2c280,
      240: 0x2d4c0,
      331: 0x2c6b0,
      432: 0x2b510,
      466: 0x2cc70,
      487: 0x2ba80,
      488: 0x2bd10,
      538: 0x2b430,
      539: 0x2b4f0,
      544: 0x2beb0,
      545: 0x2ca30,
      632: 0x2d090,
      633: 0x2d840,
      662: 0x2ccb0,
      663: 0x2c3e0,
      664: 0x2d740,
      666: 0x2d540,
      669: 0x2bdf0,
    },
    k_scan_stage1: 0x40000,
    k_scan_stage2: 0x60000,

    k_evf_cv: 0x784318,
    k_sysent_661: 0x110a760,
    k_jmp_rsi: 0x704d5,
  },
  "12.00": {
    fw_status:
      "state=UNTESTED-on-hardware webkit=offline-from-sprx " +
      "anchor=findcaller-validated-on-11.50 " +
      "kernel_rvas=verified-vs-kernel_1202.elf kpatch=10/10-sites-verified",

    k_idt_rsvd: 0x1c1d00,

    wk_expm1_builtin: 0x2585090,
    wk_JSFunction_m_function: 0x28,

    wk_POP_RDI_RET: 0x4902f,
    wk_POP_RSI_RET: 0x10e37,
    wk_POP_RDX_RET: 0xf7a,
    wk_POP_RCX_RET: 0x53c0b,
    wk_POP_RAX_RET: 0x22f53,
    wk_POP_R8_RET: 0x22f52,
    wk_POP_R9_RET: 0x60b6c1,
    wk_LEAVE_RET: 0x11823,
    wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x2b5cb,
    wk_PUSH_RDX_POP_RSP_RET: 0x2abb03a,
    wk_MOV_RDI_RSI_30_CALL: 0x295dcd8,
    wk_POP_RAX_MOV_RAX_JMP_18: 0x8e4873,
    wk_PUSH_RBP_MOV_RBP_RSP_10: 0x285e10,
    wk_MOV_RDI_RAX_8_CALL_20: 0x6c7b0d,
    wk_MOV_RDX_RAX_18_CALL_10: 0xd37cca,

    pivot_view_sp: 0x38,
    wk_ArrayBuffer_m_impl: 0x10,
    wk_ArrayBuffer_m_contents_m_data: 0x10,

    wk___imp___error: 0x3cbcc48,
    k__error: 0x299c0,
    wk___imp_pthread_create: 0x3cbdb80,
    k_pthread_create: 0x24e00,

    k_stubs: {
      3: 0x2c160,
      4: 0x2b8c0,
      5: 0x2b960,
      6: 0x2d610,
      20: 0x2cb60,
      23: 0x2b6e0,
      24: 0x2d5d0,
      25: 0x2b4c0,
      30: 0x2c9c0,
      54: 0x2cfe0,
      92: 0x2b640,
      97: 0x2d040,
      98: 0x2b5e0,
      104: 0x2d370,
      105: 0x2b480,
      106: 0x2d470,
      118: 0x2b2e0,
      135: 0x2c270,
      240: 0x2d4b0,
      331: 0x2c6a0,
      432: 0x2b500,
      466: 0x2cc60,
      487: 0x2ba70,
      488: 0x2bd00,
      538: 0x2b420,
      539: 0x2b4e0,
      544: 0x2bea0,
      545: 0x2ca20,
      632: 0x2d080,
      633: 0x2d830,
      662: 0x2cca0,
      663: 0x2c3d0,
      664: 0x2d730,
      666: 0x2d530,
      669: 0x2bde0,
    },
    k_scan_stage1: 0x40000,
    k_scan_stage2: 0x60000,

    k_evf_cv: 0x784798,
    k_sysent_661: 0x110a760,
    k_jmp_rsi: 0x47b31,
  },
  "13.00": {
    fw_status:
      "state=proven step10=32/0-x3 reboot=0 webkit=step7-20/20 anchor=findcaller kernel_rvas=verified-on-hardware kpatch=1300.bin-10-sites-verified bug=poops",

    k_idt_rsvd: 0x1c1d40,

    wk_expm1_builtin: 0x2586880,
    wk_JSFunction_m_function: 0x28,

    wk_POP_RDI_RET: 0x5c480,
    wk_POP_RSI_RET: 0x6e45e,
    wk_POP_RDX_RET: 0x12c5ba,
    wk_POP_RCX_RET: 0x1bade,
    wk_POP_RAX_RET: 0x10504,
    wk_POP_R8_RET: 0x9b311,
    wk_POP_R9_RET: 0x1dcfb1,
    wk_LEAVE_RET: 0x182f7,
    wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x548b,
    wk_PUSH_RDX_POP_RSP_RET: 0x2abccaa,
    wk_MOV_RDI_RSI_30_CALL: 0x295f948,
    wk_POP_RAX_MOV_RAX_JMP_18: 0x1d989e3,
    wk_PUSH_RBP_MOV_RBP_RSP_10: 0x25bae0,
    wk_MOV_RDI_RAX_8_CALL_20: 0x4a0406,
    wk_MOV_RDX_RAX_18_CALL_10: 0x1ec3ada,

    pivot_view_sp: 0x38,
    wk_ArrayBuffer_m_impl: 0x10,
    wk_ArrayBuffer_m_contents_m_data: 0x10,

    wk___imp___error: 0x3cb8cc8,
    k__error: 0x26420,
    wk___imp_pthread_create: 0x3cb9c00,
    k_pthread_create: 0x10110,

    k_stubs: {
      3: 0x2c170,
      4: 0x2b8d0,
      5: 0x2b970,
      6: 0x2d620,
      20: 0x2cb70,
      23: 0x2b6f0,
      24: 0x2d5e0,
      25: 0x2b4d0,
      30: 0x2c9d0,
      54: 0x2cff0,
      92: 0x2b650,
      97: 0x2d050,
      98: 0x2b5f0,
      104: 0x2d380,
      105: 0x2b490,
      106: 0x2d480,
      118: 0x2b2f0,
      135: 0x2c280,
      240: 0x2d4c0,
      331: 0x2c6b0,
      432: 0x2b510,
      466: 0x2cc70,
      487: 0x2ba80,
      488: 0x2bd10,
      538: 0x2b430,
      539: 0x2b4f0,
      544: 0x2beb0,
      545: 0x2ca30,
      632: 0x2d090,
      633: 0x2d840,
      662: 0x2ccb0,
      663: 0x2c3e0,
      664: 0x2d740,
      666: 0x2d540,
      669: 0x2bdf0,
    },
    k_scan_stage1: 0x40000,
    k_scan_stage2: 0x60000,

    k_kl_lock: 0xe6c20,

    k_evf_cv: 0x0,
    k_sysent_661: 0x110a760,
    k_jmp_rsi: 0x47b31,

    payload: "payload.bin",
    k_oid_kern_file: 0x1a2f8a0,
    k_oid_maxfilesperproc: 0x1a2f950,
    k_oid_maxprocperuid: 0x1a3ba88,
    k_oid_maxfiles: 0x1a2f9a8,
    k_arg1_maxfilesperproc: 0x22cc47c,
    k_arg1_maxprocperuid: 0x22cc478,
    k_arg1_maxfiles: 0x22cc474,
    k_sysctl_handle_int: 0x3fa090,
    k_prison0: 0x1a5c0c0,
    k_rootvnode: 0x2136e90,
    k_sysent: 0x1102b70,
  },
  "12.50": {
    fw_status:
      "state=UNTESTED-on-hardware " +
      "webkit=addfw-from-decrypted-12.50-modules (15/15 gadgets, 35/35 stubs) " +
      "anchor=findcaller-offline (self-check reproduces the known 11.50 and " +
      "12.00 anchors) " +
      "kernel_rvas=asserted-by-supplied-table STILL-UNVERIFIED (no 12.50 kernel " +
      "dump) but CORROBORATED: all three byte-verified in the 13.00 hardware dump " +
      "AND in kernel_1202.elf at the identical RVAs, and 12.02<->13.00 share their " +
      "first megabyte 96.7% at ZERO shift (11.00<->12.02 is 3.7%), so 12.50/12.52 " +
      "sit between two builds whose low text does not move " +
      "kpatch=1250.bin bug=poops",

    wk_expm1_builtin: 0x2585110,
    wk_JSFunction_m_function: 0x28,

    wk_POP_RDI_RET: 0x4902f,
    wk_POP_RSI_RET: 0x10e37,
    wk_POP_RDX_RET: 0x771ea,
    wk_POP_RCX_RET: 0x5def9,
    wk_POP_RAX_RET: 0x22f53,
    wk_POP_R8_RET: 0x22f52,
    wk_POP_R9_RET: 0x60b6c1,
    wk_LEAVE_RET: 0x77caa,
    wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x2b5cb,
    wk_PUSH_RDX_POP_RSP_RET: 0x2abb0ba,
    wk_MOV_RDI_RSI_30_CALL: 0x295dd58,
    wk_POP_RAX_MOV_RAX_JMP_18: 0x8e4873,
    wk_PUSH_RBP_MOV_RBP_RSP_10: 0x285e10,
    wk_MOV_RDI_RAX_8_CALL_20: 0x6c7b0d,
    wk_MOV_RDX_RAX_18_CALL_10: 0xd37cca,

    pivot_view_sp: 0x38,
    wk_ArrayBuffer_m_impl: 0x10,
    wk_ArrayBuffer_m_contents_m_data: 0x10,

    wk___imp___error: 0x3cb4c48,
    k__error: 0xd9d0,
    wk___imp_pthread_create: 0x3cb5b80,
    k_pthread_create: 0x23d20,

    k_stubs: {
      3: 0x2c160,
      4: 0x2b8c0,
      5: 0x2b960,
      6: 0x2d610,
      20: 0x2cb60,
      23: 0x2b6e0,
      24: 0x2d5d0,
      25: 0x2b4c0,
      30: 0x2c9c0,
      54: 0x2cfe0,
      92: 0x2b640,
      97: 0x2d040,
      98: 0x2b5e0,
      104: 0x2d370,
      105: 0x2b480,
      106: 0x2d470,
      118: 0x2b2e0,
      135: 0x2c270,
      240: 0x2d4b0,
      331: 0x2c6a0,
      432: 0x2b500,
      466: 0x2cc60,
      487: 0x2ba70,
      488: 0x2bd00,
      538: 0x2b420,
      539: 0x2b4e0,
      544: 0x2bea0,
      545: 0x2ca20,
      632: 0x2d080,
      633: 0x2d830,
      662: 0x2cca0,
      663: 0x2c3d0,
      664: 0x2d730,
      666: 0x2d530,
      669: 0x2bde0,
    },
    k_scan_stage1: 0x40000,
    k_scan_stage2: 0x60000,

    k_evf_cv: 0x0,
    k_sysent_661: 0x110a760,
    k_jmp_rsi: 0x47b31,
    k_kl_lock: 0xe6c20,
  },
};

PS4["13.50"] = {
  fw_status:
    "state=663-JB-PROVEN-on-hw webkit=13.00-module libkernel=13.50-stubs " +
    "kernel_rvas=MEASURED-from-kernel_1350.elf (kderive 16/16, adversarial 16/16 GO) " +
    "kpatch=1350.bin-BUILT-10/10-neg-controls-pass-UNTESTED-on-hw payload=payload2.bin-PS4HEN(works<=13.52) bug=663",

  wk_expm1_builtin: 0x2586880,
  wk_JSFunction_m_function: 0x28,

  wk_POP_RDI_RET: 0x5c480,
  wk_POP_RSI_RET: 0x6e45e,
  wk_POP_RDX_RET: 0x12c5ba,
  wk_POP_RCX_RET: 0x1bade,
  wk_POP_RAX_RET: 0x10504,
  wk_POP_R8_RET: 0x9b311,
  wk_POP_R9_RET: 0x1dcfb1,
  wk_LEAVE_RET: 0x182f7,
  wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x548b,
  wk_PUSH_RDX_POP_RSP_RET: 0x2abccaa,
  wk_MOV_RDI_RSI_30_CALL: 0x295f948,
  wk_POP_RAX_MOV_RAX_JMP_18: 0x1d989e3,
  wk_PUSH_RBP_MOV_RBP_RSP_10: 0x25bae0,
  wk_MOV_RDI_RAX_8_CALL_20: 0x4a0406,
  wk_MOV_RDX_RAX_18_CALL_10: 0x1ec3ada,

  pivot_view_sp: 0x38,
  wk_ArrayBuffer_m_impl: 0x10,
  wk_ArrayBuffer_m_contents_m_data: 0x10,

  wk___imp___error: 0x3cb8cc8,
  k__error: 0x1a0f0,
  wk___imp_pthread_create: 0x3cb9c00,
  k_pthread_create: 0x21790,

  k_stubs: {
    3: 0x2c170,
    4: 0x2b8d0,
    5: 0x2b970,
    6: 0x2d620,
    20: 0x2cb70,
    23: 0x2b6f0,
    24: 0x2d5e0,
    25: 0x2b4d0,
    30: 0x2c9d0,
    54: 0x2cff0,
    92: 0x2b650,
    97: 0x2d050,
    98: 0x2b5f0,
    104: 0x2d380,
    105: 0x2b490,
    106: 0x2d480,
    118: 0x2b2f0,
    135: 0x2c280,
    240: 0x2d4c0,
    331: 0x2c6b0,
    432: 0x2b510,
    466: 0x2cc70,
    487: 0x2ba80,
    488: 0x2bd10,
    538: 0x2b430,
    539: 0x2b4f0,
    544: 0x2beb0,
    545: 0x2ca30,
    632: 0x2d090,
    633: 0x2d840,
    662: 0x2ccb0,
    663: 0x2c3e0,
    664: 0x2d740,
    666: 0x2d540,
    669: 0x2bdf0,
  },
  k_scan_stage1: 0x40000,
  k_scan_stage2: 0x60000,

  // KERNEL RVAs measured 2026-09-16 from kernel_1350.elf (kdump5 tier0->rebase
  // ->tier1, kderive 16/16, adversarially verified 16/16 GO). 13.50 is its own
  // build (!= 13.52): .text moved from 13.00 by idt_rsvd +0x20, sysctl_handle_int
  // +0x450, evf_cv +0x440; jmp_rsi/kl_lock/sysent carried; all .data identical.
  k_idt_rsvd: 0x1c1d60,
  k_sysctl_handle_int: 0x3fa4e0,
  k_jmp_rsi: 0x47b31,
  k_kl_lock: 0xe6c20,
  k_evf_cv: 0x784e18,
  k_sysent: 0x1102b70,
  k_sysent_661: 0x110a760,
  k_oid_kern_file: 0x1a2f8a0,
  k_oid_maxfilesperproc: 0x1a2f950,
  k_oid_maxprocperuid: 0x1a3ba88,
  k_oid_maxfiles: 0x1a2f9a8,
  k_arg1_maxfilesperproc: 0x22cc47c,
  k_arg1_maxprocperuid: 0x22cc478,
  k_arg1_maxfiles: 0x22cc474,
  k_prison0: 0x1a5c0c0,
  k_rootvnode: 0x2136e90,
  kpatch: "1350.bin", // BUILT (anchored in kernel_1350.elf); kpatch.js 10/10, both neg controls refuse; UNTESTED on hw
  payload: "payload2.bin", // PS4-HEN, works through 13.52
};

PS4["13.52"] = Object.assign({}, PS4["13.50"], {
  alias_of: "13.50",

  k_idt_rsvd: 0x1c1e00,

  k_oid_kern_file: 0x1a2f8a0,
  k_oid_maxfilesperproc: 0x1a2f950,
  k_oid_maxprocperuid: 0x1a3ba88,
  k_oid_maxfiles: 0x1a2f9a8,
  k_arg1_maxfilesperproc: 0x22cc47c,
  k_arg1_maxprocperuid: 0x22cc478,
  k_arg1_maxfiles: 0x22cc474,
  k_sysctl_handle_int: 0x3fa8e0,
  k_prison0: 0x1a5c0c0,
  k_rootvnode: 0x2136e90,
  k_sysent: 0x1102b70,
  k_sysent_661: 0x110a760,
  k_jmp_rsi: 0x4d6d0,

  k_kl_lock: 0xe6c60,
  k_evf_cv: 0x785228,

  kpatch: "1352.bin",

  payload: "goldhen.bin",
  fw_status:
    "state=663-LIVE-on-hardware shares=13.50 (webkit+libkernel) " +
    "kernel_rvas=MEASURED-from-kernel_1352.elf (kdump5 tier1 36MB pass=39/0, " +
    "kderive 16/16 recipes) kpatch=1352.bin-24-sites-verified-OFFLINE-ONLY " +
    "payload=payload2.bin-PS4HEN-native-1352 (patched-GoldHEN KP'd 2/2) " +
    "bug=663",
});

PS4["13.02"] = Object.assign({}, PS4["13.00"], {
  alias_of: "13.00", // WebKit + libkernel only; kernel side below is MEASURED

  k_idt_rsvd: 0x1c1d50,
  k_sysctl_handle_int: 0x3fa0a0,
  k_jmp_rsi: 0x47b31,
  k_kl_lock: 0xe6c20,
  k_evf_cv: 0x7849d8,
  k_sysent: 0x1102b70,
  k_sysent_661: 0x110a760,
  k_oid_kern_file: 0x1a2f8a0,
  k_oid_maxfilesperproc: 0x1a2f950,
  k_oid_maxprocperuid: 0x1a3ba88,
  k_oid_maxfiles: 0x1a2f9a8,
  k_arg1_maxfilesperproc: 0x22cc47c,
  k_arg1_maxprocperuid: 0x22cc478,
  k_arg1_maxfiles: 0x22cc474,
  k_prison0: 0x1a5c0c0,
  k_rootvnode: 0x2136e90,
  kpatch: "1302.bin", // ported from 1300.c, 18 sites +0x10; HW-PROVEN on 13.02 (KEXEC rc=0, pass=51)
  payload: "payload2.bin", // PS4-HEN, works through 13.52; replaces the non-shipped 13.00 placeholder
  fw_status:
    "state=663-JB+KPATCH-PROVEN-on-hw-pass=51 shares=13.00 (webkit+libkernel, PRIMITIVE-OK) " +
    "kernel_rvas=MEASURED-from-kernel_1302.elf (16/16 GO) same-kernel-as=13.04 " +
    "kpatch=1302.bin-HW-PROVEN-KEXEC-rc0 payload=payload2.bin-PS4HEN(works<=13.52) bug=663",
});

PS4["13.04"] = Object.assign({}, PS4["13.00"], {
  alias_of: "13.00", // WebKit + libkernel only; kernel side below is MEASURED

  k_idt_rsvd: 0x1c1d50,
  k_sysctl_handle_int: 0x3fa0a0,
  k_jmp_rsi: 0x47b31,
  k_kl_lock: 0xe6c20,
  k_evf_cv: 0x7849d8,
  k_sysent: 0x1102b70,
  k_sysent_661: 0x110a760,
  k_oid_kern_file: 0x1a2f8a0,
  k_oid_maxfilesperproc: 0x1a2f950,
  k_oid_maxprocperuid: 0x1a3ba88,
  k_oid_maxfiles: 0x1a2f9a8,
  k_arg1_maxfilesperproc: 0x22cc47c,
  k_arg1_maxprocperuid: 0x22cc478,
  k_arg1_maxfiles: 0x22cc474,
  k_prison0: 0x1a5c0c0,
  k_rootvnode: 0x2136e90,
  kpatch: "1302.bin", // SAME kernel as 13.02 -> reuses the one blob (HW-PROVEN on 13.02)
  payload: "payload2.bin", // PS4-HEN, works through 13.52
  fw_status:
    "state=663-JB+KPATCH-via-13.02(pass=51) shares=13.00 (webkit+libkernel, PRIMITIVE-OK) " +
    "kernel_rvas=SAME-KERNEL-AS-13.02 (measured from kernel_1302.elf, 16/16 GO) " +
    "kpatch=1302.bin-shared-HW-PROVEN payload=payload2.bin-PS4HEN(works<=13.52) bug=663",
});

PS4["12.02"] = Object.assign({}, PS4["12.00"], {
  alias_of: "12.00",
  fw_status:
    "state=UNTESTED-on-hardware shares=12.00 " +
    "kernel_rvas=verified-vs-kernel_1202.elf (this firmware) " +
    "kpatch=1200.bin-10-sites-verified bug=lapse",
  kpatch: "1200.bin",
});

PS4["12.52"] = Object.assign({}, PS4["12.50"], {
  alias_of: "12.50",
  fw_status:
    "state=UNTESTED-on-hardware shares=12.50 " +
    "webkit=assumed-identical-to-12.50 (no 12.52 module dump) " +
    "kernel_rvas=STILL-UNVERIFIED but corroborated via 12.02+13.00 dumps " +
    "kpatch=1250.bin bug=poops",
  kpatch: "1250.bin",
});


PS4["14.00"] = Object.assign({}, PS4["13.52"], {
  alias_of: "13.52-webkit",

  // Reported on screen on every run, so it names what actually runs: the
  // kernel stage comes from afterglow, and the payload is picked by ?mode.
  fw_status:
    "state=14.00 " +
    "webkit=13.52-identical " +
    "kernel=afterglow (apm-UAF, own kernel stage) " +
    "payload=hen.bin|goldhen.bin",

  k_stubs: undefined,
  wk___imp_pthread_create: undefined,
  k_pthread_create: undefined,

  k_idt_rsvd: undefined,
  k_sysctl_handle_int: undefined,
  k_jmp_rsi: undefined,
  k_kl_lock: undefined,
  k_evf_cv: undefined,
  k_sysent: undefined,
  k_sysent_661: undefined,

  k_oid_kern_file: undefined,
  k_oid_maxfilesperproc: undefined,
  k_oid_maxprocperuid: undefined,
  k_oid_maxfiles: undefined,

  k_arg1_maxfilesperproc: undefined,
  k_arg1_maxprocperuid: undefined,
  k_arg1_maxfiles: undefined,

  k_prison0: undefined,
  k_rootvnode: undefined,
});

/* 14.02 inherits the userland offsets from 14.00.
 *
 * Between 13.52 and 14.00, 21 of 22 wk_ fields were already bit-identical --
 * 14.00 runs WebKit from 13.52 verbatim. That 14.02 does the same is assumed,
 * not measured. The assumption is not dangerous: jb.js compares each of the
 * 15 WebKit gadgets byte for byte before it uses one, and stops with
 * GADGET-BAD <name> rather than running on a wrong address. afterglow checks
 * all 14 libc gadgets and the HOST room the same way.
 *
 * The kernel addresses are derived, not inherited -- they live in afterglow.js
 * and they are the only ones written without a check.
 */
PS4["14.02"] = Object.assign({}, PS4["14.00"], {
  fw_status:
    "state=14.02 webkit=inherited-from-14.00 (unmeasured, checked at runtime) " +
    "kernel=afterglow (apm-UAF, own kernel stage) payload=hen.bin|goldhen.bin",
});

/* 14.04: kernel-only security update (2026-12-03). WebKit module shifted
   uniformly by +0x4000 from 13.50 for most gadgets; POP_R8_RET relocated
   entirely (old site destroyed). Kernel handled by afterglow independently.
   Structural offsets (JSFunction_m_function, pivot_view_sp, ArrayBuffer)
   are version-independent constants. */
PS4["14.04"] = Object.assign({}, PS4["14.02"], {
  alias_of: "14.02-webkit-shifted",

  fw_status:
    "state=14.04-FULL " +
    "webkit=14.04-measured(+0x4000-from-13.50,POP_R8-relocated) " +
    "kernel=afterglow (apm-UAF, own kernel stage) " +
    "payload=hen.bin|goldhen.bin " +
    "shellcore=30-patches-carried-from-14.02 proc=p_comm+path",

  /* --- confirmed from 1404.js (García Casado) --- */
  wk_POP_RDI_RET: 0x60480,
  wk_POP_RSI_RET: 0x7245e,
  wk_POP_RDX_RET: 0x1305ba,
  wk_POP_RCX_RET: 0x1fade,
  wk_POP_RAX_RET: 0x14504,
  wk_POP_R8_RET: 0x230cbe1,          /* relocated; not +0x4000 */
  wk_LEAVE_RET: 0x1c2f7,
  wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x948b,

  /* --- +0x4000 delta applied to 13.50 values --- */
  wk_expm1_builtin: 0x258a880,       /* 0x2586880 + 0x4000 */
  wk_POP_R9_RET: 0x1e0fb1,           /* 0x1dcfb1 + 0x4000 */
  wk_PUSH_RDX_POP_RSP_RET: 0x2ac0caa, /* 0x2abccaa + 0x4000 */
  wk_MOV_RDI_RSI_30_CALL: 0x2963948, /* 0x295f948 + 0x4000 */
  wk_POP_RAX_MOV_RAX_JMP_18: 0x1d9c9e3, /* 0x1d989e3 + 0x4000 */
  wk_PUSH_RBP_MOV_RBP_RSP_10: 0x25fae0, /* 0x25bae0 + 0x4000 */
  wk_MOV_RDI_RAX_8_CALL_20: 0x4a4406, /* 0x4a0406 + 0x4000 */
  wk_MOV_RDX_RAX_18_CALL_10: 0x1ec7ada, /* 0x1ec3ada + 0x4000 */

  /* --- structural offsets (version-independent) --- */
  wk_JSFunction_m_function: 0x28,
  pivot_view_sp: 0x38,
  wk_ArrayBuffer_m_impl: 0x10,
  wk_ArrayBuffer_m_contents_m_data: 0x10,

  /* --- import table offsets (+0x4000 delta) --- */
  wk___imp___error: 0x3cbccc8,        /* 0x3cb8cc8 + 0x4000 */
  k__error: 0x1a0f0,                  /* libkernel, unchanged */
  wk___imp_pthread_create: 0x3cbdc00, /* 0x3cb9c00 + 0x4000 */
  k_pthread_create: 0x21790,          /* libkernel, unchanged */

  /* --- 298 syscall stubs extracted from libkernel_web.sprx dump (+0x8010 segment base) --- */
  k_stubs: {
    1: 0x2bcca, 2: 0x2c1b0, 3: 0x2c170, 4: 0x2b8d0, 5: 0x2b970, 6: 0x2d620, 7: 0x2cb90,
    10: 0x2c090, 12: 0x2b130, 15: 0x2ca70, 20: 0x2cb70, 23: 0x2b6f0, 24: 0x2d5e0,
    25: 0x2b4d0, 27: 0x2d780, 28: 0x2d030, 29: 0x2c340, 30: 0x2c9d0, 31: 0x2d2a0,
    32: 0x2ba60, 33: 0x2b630, 34: 0x2c050, 35: 0x2bef0, 36: 0x2c730, 37: 0x2d0b0,
    39: 0x2b750, 41: 0x2bbc0, 42: 0x2ba10, 43: 0x2b530, 44: 0x2c570, 47: 0x2b5d0,
    49: 0x2cee0, 50: 0x2c210, 53: 0x2b9b0, 54: 0x2cff0, 55: 0x2c990, 56: 0x2bf70,
    59: 0x2c7dd, 65: 0x2d460, 73: 0x2b150, 74: 0x2b8f0, 75: 0x2be70, 78: 0x2c910,
    79: 0x2cd50, 80: 0x2b1d0, 83: 0x2bba0, 86: 0x2c590, 89: 0x2bb20, 90: 0x2c880,
    92: 0x2b650, 93: 0x2cd30, 95: 0x2cbd0, 96: 0x2b9f0, 97: 0x2d050, 98: 0x2b5f0,
    99: 0x2cdb0, 100: 0x2b590, 101: 0x2c5b0, 102: 0x2b230, 104: 0x2d380, 105: 0x2b490,
    106: 0x2d480, 113: 0x2d110, 114: 0x2b710, 116: 0x2b570, 117: 0x2b7f0, 118: 0x2b2f0,
    120: 0x2c670, 121: 0x2c3a0, 122: 0x2c630, 124: 0x2c4a0, 125: 0x2b190, 126: 0x2cad0,
    127: 0x2c930, 128: 0x2c150, 131: 0x2c650, 133: 0x2cc50, 134: 0x2c610, 135: 0x2c280,
    136: 0x2c190, 137: 0x2c300, 138: 0x2d400, 140: 0x2c440, 141: 0x2bf90, 147: 0x2c460,
    165: 0x2cfd0, 182: 0x2bfd0, 183: 0x2bb40, 188: 0x2be50, 189: 0x2bff0, 190: 0x2b730,
    191: 0x2d680, 192: 0x2d5c0, 194: 0x2ca90, 195: 0x2c5f0, 196: 0x2d760, 202: 0x2bf50,
    203: 0x2d6a0, 204: 0x2bdd0, 206: 0x2bf30, 209: 0x2ccf0, 232: 0x2bdb0, 233: 0x2b8b0,
    234: 0x2c710, 235: 0x2c2c0, 236: 0x2b3b0, 237: 0x2d820, 238: 0x2b870, 239: 0x2d500,
    240: 0x2d4c0, 251: 0x2bca9, 253: 0x2d360, 272: 0x2c480, 289: 0x2be30, 290: 0x2c0f0,
    310: 0x2b810, 315: 0x2bb80, 324: 0x2d4a0, 325: 0x2d7a0, 327: 0x2b6b0, 328: 0x2c9f0,
    329: 0x2d340, 330: 0x2c8b0, 331: 0x2c6b0, 332: 0x2bc00, 333: 0x2d700, 334: 0x2d320,
    340: 0x2cf43, 341: 0x2caf0, 343: 0x2ce00, 345: 0x2d3c0, 346: 0x2c840, 362: 0x2d0f0,
    363: 0x2c320, 379: 0x2bd70, 392: 0x2d560, 393: 0x2b7b0, 397: 0x2b890, 400: 0x2d720,
    401: 0x2b7d0, 402: 0x2bb60, 403: 0x2c770, 404: 0x2ccd0, 405: 0x2c360, 406: 0x2d4e0,
    407: 0x2c530, 408: 0x2c420, 416: 0x2d520, 417: 0x2c550, 421: 0x2c4e4, 422: 0x2cc10,
    423: 0x2b4b0, 429: 0x2cea0, 430: 0x2b270, 431: 0x2bc40, 432: 0x2b510, 433: 0x2d2c0,
    434: 0x2c800, 435: 0x2d600, 441: 0x2b170, 442: 0x2b1b0, 443: 0x2b690, 444: 0x2b830,
    454: 0x2c8a0, 455: 0x2ba40, 456: 0x2c5d0, 464: 0x2c6d0, 466: 0x2cc70, 475: 0x2bfb0,
    476: 0x2c4c0, 477: 0x2d130, 478: 0x2cec0, 479: 0x2cc30, 480: 0x2c2a0, 481: 0x2c7b0,
    482: 0x2bbe0, 483: 0x2c010, 486: 0x2b850, 487: 0x2ba80, 488: 0x2bd10, 499: 0x2bae0,
    522: 0x2cb10, 532: 0x2d5a0, 533: 0x2d7c0, 534: 0x2b2b0, 535: 0x2ce20, 536: 0x2cf20,
    538: 0x2b430, 539: 0x2b4f0, 540: 0x2cf00, 541: 0x2b9d0, 542: 0x2b770, 543: 0x2c1d0,
    544: 0x2beb0, 545: 0x2ca30, 546: 0x2cd10, 547: 0x2d260, 548: 0x2b910, 549: 0x2d240,
    550: 0x2b250, 551: 0x2cab0, 552: 0x2c240, 553: 0x2c1f0, 554: 0x2b990, 555: 0x2b350,
    556: 0x2b3d0, 557: 0x2d420, 558: 0x2bd90, 559: 0x2c6f0, 560: 0x2cd90, 563: 0x2b330,
    564: 0x2c860, 565: 0x2cbf0, 566: 0x2c110, 567: 0x2c970, 572: 0x2d3a0, 585: 0x2bc60,
    586: 0x2c070, 587: 0x2cbb0, 588: 0x2b390, 591: 0x2b290, 592: 0x2d220, 593: 0x2be90,
    594: 0x2b6d0, 595: 0x2bcf0, 596: 0x2b450, 598: 0x2d0d0, 599: 0x2b3f0, 600: 0x2bd30,
    601: 0x2c510, 602: 0x2bed0, 603: 0x2c690, 604: 0x2bf10, 605: 0x2c400, 606: 0x2cdd0,
    607: 0x2ce40, 608: 0x2bd50, 610: 0x2c0b0, 611: 0x2c950, 612: 0x2b470, 613: 0x2d660,
    615: 0x2c750, 616: 0x2c3c0, 617: 0x2ca10, 618: 0x2d280, 619: 0x2d070, 620: 0x2b410,
    622: 0x2b310, 623: 0x2b2d0, 624: 0x2be10, 625: 0x2c8d0, 626: 0x2d580, 627: 0x2bb00,
    628: 0x2b950, 629: 0x2c260, 630: 0x2d6c0, 632: 0x2d090, 633: 0x2d840, 634: 0x2d300,
    635: 0x2c2e0, 636: 0x2b670, 637: 0x2bc80, 638: 0x2ca50, 639: 0x2d2e0, 640: 0x2c9b0,
    641: 0x2d3e0, 642: 0x2c8f0, 643: 0x2b210, 646: 0x2cb30, 647: 0x2d200, 648: 0x2b550,
    649: 0x2d6e0, 652: 0x2cc90, 653: 0x2c820, 654: 0x2b370, 655: 0x2c0d0, 656: 0x2b5b0,
    657: 0x2d7e0, 658: 0x2ce60, 659: 0x2cd70, 660: 0x2c790, 661: 0x2cb50, 662: 0x2ccb0,
    663: 0x2c3e0, 664: 0x2d740, 665: 0x2d800, 666: 0x2d540, 667: 0x2d640, 668: 0x2c130,
    669: 0x2bdf0, 670: 0x2b930, 671: 0x2ce80, 672: 0x2c380, 673: 0x2c030, 674: 0x2b1f0,
    675: 0x2b790, 676: 0x2d010, 677: 0x2d440,
  },
  k_idt_rsvd:              0x1c1d40,  /* inherited from 13.00 chain */
  k_sysctl_handle_int:     0x3fa090,
  k_jmp_rsi:               0x47b31,
  k_kl_lock:               0xe6c20,
  k_evf_cv:                0x0,
  k_sysent:                0x1102b70,
  k_sysent_661:            0x110a760,
  k_oid_kern_file:         0x1a2f8a0,
  k_oid_maxfilesperproc:   0x1a2f950,
  k_oid_maxprocperuid:     0x1a3ba88,
  k_oid_maxfiles:          0x1a2f9a8,
  k_arg1_maxfilesperproc:  0x22cc47c,
  k_arg1_maxprocperuid:    0x22cc478,
  k_arg1_maxfiles:         0x22cc474,
  k_prison0:               0x0111fa18,
  k_rootvnode:             0x02136e90,

  /* --- HEN kpayload data offsets (from yxbxO/ps4-hen 0c44032 1404.c) --- */
  k1404_allproc:                         0x022bbd00,
  k1404_security_flags:                  0x06380514,
  k1404_target_id:                       0x063804c8,
  k1404_qa_flags:                        0x063804d4,
  k1404_utoken_flags:                    0x063804f0,
  k1404_root_vnode:                      0x02136e90,

  /* --- HEN kpayload function offsets (from 1404.c) --- */
  k1404_hook_xfast_syscall:              0x001c0,
  k1404_hook_sysent:                     0x1102b70,
  k1404_hook_amd_syscall_patch1:         0x0000490,
  k1404_hook_amd_syscall_patch2:         0x00004b5,
  k1404_hook_amd_syscall_patch3:         0x00004b9,
  k1404_hook_amd_syscall_patch4:         0x00004c2,
  k1404_hook_dmpml4i:                    0x031be1c4,
  k1404_hook_dmpdpi:                     0x031be1c8,
  k1404_hook_pml4pml4i:                  0x031be214,
  k1404_hook_pml4base:                   0x01ac34,
  k1404_hook_doreti_iret:                0x03e5177,
  k1404_hook_mprotect_fix1:              0x01a0f04,
  k1404_hook_mprotect_fix2:              0x01a0f10,
  k1404_hook_mmap_self:                  0x000d82f,
  k1404_hook_vm_map_protect_check:       0x003fc83f,
  k1404_hook_ptrace_check:               0x0041e835,
  k1404_hook_aio_rw_check:               0x003e7e97,
  k1404_hook_mountpfs_setkeys1:          0x006a3e39,
  k1404_hook_mountpfs_setkeys2:          0x006a406a,

  /* --- SceShellUI patches (userland, carried from 14.02) --- */
  k1404_patch_sblRcMgrIsAllowDebugMenu:  0x0001d100,
  k1404_patch_sblRcMgrIsStoreMode:       0x0001d460,
  k1404_patch_CreateUserForIDU:          0x0018b3b0,
  k1404_patch_remote_play_menu:          0x00ec8be2,

  /* --- SceShellCore patches (userland, carried from 14.02) --- */
  k1404_patch_app_installer:             0x001389a0,
  k1404_patch_check_system_version:      0x003ca3a7,
  k1404_patch_check_title_system_update: 0x003cd5f0,
  k1404_patch_sceKernelIsGenuineCEX1:    0x0016f5a4,
  k1404_patch_sceKernelIsGenuineCEX2:    0x00874c14,
  k1404_patch_sceKernelIsGenuineCEX3:    0x008c4f32,
  k1404_patch_sceKernelIsGenuineCEX4:    0x00a287e4,
  k1404_patch_nidf_libSceDipsw1:         0x0016f5d2,
  k1404_patch_nidf_libSceDipsw2:         0x0024e11c,
  k1404_patch_nidf_libSceDipsw3:         0x00874c42,
  k1404_patch_nidf_libSceDipsw4:         0x00a28812,
  k1404_patch_enable_data_mount:         0x00323380,
  k1404_patch_enable_psvr:               0x00dafb80,
  k1404_patch_enable_fpkg:               0x003de07f,
  k1404_patch_fake_free:                 0x00fd13f9,
  k1404_patch_pkg_installer:             0x00a11d31,
  k1404_patch_ext_hdd:                   0x0061465d,
  k1404_patch_debug_trophies:            0x0074d5e9,
  k1404_patch_disable_screenshot:        0x000d2216,

  /* --- proc struct offsets --- */
  k1404_proc_p_comm_offset:              0x00000454,
  k1404_proc_path_offset:                0x00000474,
});

export function offsetsFor(uaString) {
  const m = (uaString || "").match(/PlayStation\s+4[\/ ](\d+)\.(\d+)/);
  if (!m) return { key: null, off: null };

  const key = m[1] + "." + parseInt(m[2], 16).toString(16).padStart(2, "0");
  return { key, off: PS4[key] || null };
}
