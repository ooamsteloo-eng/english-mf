window.practice=(()=>{
  let generation=0, catalog, timer, stream, recorder, playback, view={}, root;
  const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
  const driveRecordings={
  "11884": "1eDYWV8plpmQ62PMNzXAmu0llze3kgVe4",
  "11885": "1Ew4QvP44h5oqr33H8XvD_PcJ06bd_bqd",
  "11886": "1XJFxMic_Kxq-rdBSQPeuva9W27fJaNbW",
  "11887": "1jrQGlu5GeQKnSN696qjyCmEYAevBdwgy",
  "11904": "1Owjcwa7sFXeqm6dnEIph51_Ikdicgg5J",
  "11905": "1D0yDoeYCvg_31Ln9Vj9Cz18MMqOxWvcN",
  "11906": "1FJSfoDCJMa2_tZkeEidh0khveH0M2Zo7",
  "11907": "1dXjB_fIQz1fyankoaQKmT31rP7egOeMS",
  "11941": "1fIZO9HdzMF2XylrFRQsfAwo0XbKzxEW8",
  "11942": "1FjyG71kMTC_vYZSlvoIkvCx_QWFaaDKM",
  "11943": "1BuAW8imeYHj3Vz4BSf7kTk8c4JYs5ZmM",
  "11944": "1HQ-BjV65C93hnVJMn9n6MqLsOlk2yPAX",
  "11972": "1F5yxXm40HJv03dUSaXMKBLWUtPrqCjeL",
  "11973": "1NdxhiCiw35TaF2igl1tjK3xdUGy8K5VW",
  "11974": "1R2SpAA8iCvqhNGswN-BPPhd22Qxazp_Z",
  "11975": "18pZqYXmxnW5XUgtEZvpr3Rg0XayQbXlY",
  "12001": "1S05XzvrLUC1nnqECXy159klNjjNiyvIF",
  "12002": "1rhrTbsTxNxCfbz4VDYN497W5g46GkzmG",
  "12003": "1Q0de6Ee88HgNbbjsr5M5ZtTjlK5_uPCG",
  "12004": "14cJG0tZOv5lSuVBQ9kYNwQzMJ0gBJE7i",
  "12032": "1uvjRBjvsfQcxPojWwdlAt3gysqC-L4vP",
  "12033": "1wBWYXPUzxvNOBlwUGxsFfA-u6bCEd3yT",
  "12034": "12Y_t5EgHVa5alYiJF6VrPMSi1A9BHLh_",
  "12035": "1IDhNBUEGaq-r4pyiHph2A5BLfvFrAega",
  "12064": "1aVxBQWHdWChz8Iak8r873DturxtDoVXc",
  "12065": "1b7jgrRFz1OhStFVpJOgWO99j-uLs5-Nm",
  "12066": "13bDdy71l8RqMZ61vKV8UdwSIWvIBtohU",
  "12067": "1TgqQqLUPZYa3C0-FaBisKrJ864L8oPr5",
  "12097": "1laWCvwHi8-iQw2-qe8GnhXx5--f-nmxt",
  "12098": "1EgvTcoSkEy9M_Y7uh6oJSYdrRDACMksU",
  "12099": "1jy50spxSV2PZ2IFY9-oT8UelKVGAmXNC",
  "12100": "1HkFebtwhoUyZGsr3nRrVjyb22KuVtuns",
  "12127": "1-GvFue9FbwURw3O5PLkz9Dij3Yh3Y19J",
  "12128": "1_yzIkyVpvKzdc54jEm29ucldQv7o23IZ",
  "12129": "19lnXBe-lJ283fYdXKFXmvI6N12v6CLg6",
  "12130": "1GJwV_KqlIG0JLRtDWSDOhMdRyzWx4sid",
  "12155": "1yx7AHOLRD5OrS-Nzpd7r6kpjqkqs4hPq",
  "12156": "1gIpiCehNdJkx09HSEcAXWr5y5EVcRiAu",
  "12157": "1nYV2nTDXjYNXJa9BLTrXcEaLrG3qLojV",
  "12158": "13gUaZHSP1RFkwRlPAJq_TwGBmK-d20L8",
  "12183": "1MzdioFLUdmoYphEKh58SJ1s7oN7pZ-lI",
  "12184": "12oT4gTNVbeqtE17zaWJkAPj5rpxXK2nF",
  "12185": "1XTdnOL5YeGXbrBKHNfE2BFepOedNdHZJ",
  "12186": "1cQksH5XeDt1HMfS3j94xy1EcbUGdx1UX",
  "12211": "125SkeIH_GhSPHHMAChrzcxzIkg00rytB",
  "12212": "1slFz57JHAM_3W7h0idPD_hInaf7ZDhxB",
  "12213": "1mU5sP42n-SrpK98ibzPhuOVGXPUCvNQy",
  "12214": "144Tl4_nLA0tTFB8D0AaTQEfMgQDo7RBV",
  "12237": "1ty1lzX-CoBywtOUMtdjRXUqkiHGeDGvs",
  "12238": "1sfvusJYS6LRUEu6lBAigJkPtg4T-Ar18",
  "12239": "14zdWewhkNi-cx40_YyvBfsGsxdiqqTss",
  "12240": "1Fxp-b1J4oyK01sdkIsu03CsTjb56NP5M",
  "12410": "1BZHsXTTKNCsTgyi8J88_ZbZ8f4bAUa7n",
  "12411": "1JXLxhpLfRJcB1NDI7qmTE_yf0-tCXsTI",
  "12412": "17ImumB1BkSO69hAacGVznVfM6O5-Ol7u",
  "12413": "1WQ-_QzEIveKmlC6jQNvmqHxUCzcDxjnx",
  "12447": "1bp3mSX32otfU8Xr6BEPswUOfYDW27Xjc",
  "12448": "1EcjeN7g2asLn0coKVtG1aWQmoZftlmqO",
  "12449": "1uLzjjP4T5BP8WNPUHTGZHUdlMVSPAA3t",
  "12450": "1mpUJr-2RDVkADZw1pue01WAXW4MTJHjZ",
  "12488": "1JvHryKFzd8iKNZgDFPRSrLEmAcujbeJ4",
  "12489": "1qb7sgXgftQDo3PGp-oCBncvVJ0peu2xH",
  "12490": "1bAptOtHG0-yEV2axK_RcG8z6otAu-78s",
  "12491": "1qa2zp1-7NfZnHS37KxEeK6YPLPdVphdh",
  "12555": "10M0cuupNDrAFgq84AJM5KTs6I_YymvAU",
  "12556": "1cWveRZI6pCdsqj_Cp4qjoecH3o-o30au",
  "12557": "1QJtG9qD5Zvzlm8RNd_QhAZtlI6QPqxi_",
  "12558": "10e_vN3rFtYyU-khVmhxMm0pxGV5HBp3n",
  "12612": "1maTjfS5a67L0dtavmxdxEL5jxUOqZ3Eu",
  "12613": "1DU9KED4pf0VIQYONP1yB0LCWPoWHmt0d",
  "12614": "1VTe38tUNxrvTD-4dENsUlm8jVmOu83LM",
  "12709": "1mSDuF2OUE3wuP2t0Dc-tkLU3-a-WQ8aq",
  "12710": "1tNGC9ZuJp8VhWQbGEpWhEmz0aRlfzPhb",
  "12711": "1iVRY7CVEGsdSWTRoKWb7QU_l78HcxDbA",
  "12712": "1mR2UUOq53tIC0uxckA0fHRoterBeRVDB",
  "12743": "1aOkvSavuMWBOWLab8GhmUEHZsXJw4WQQ",
  "12744": "1cUf_-aqRUioRPpS0GQ_rToMjH5-xIZfM",
  "12745": "1IsbZ0XAvN8IwBJ5ZRVbMFbzIit7kzn2q",
  "12746": "16jHe6BufZFuGwJ3Gt89afQjd6ZNkHXWx",
  "13180": "19t4RyOmiD6771u_U2UTof2dJA06kh6rP",
  "13181": "1OXVamMwjPrV9LFdX59lsEOGDrscnInZ_",
  "13182": "11YkN582redjKFhgrkAT8mSxKW4ZfIZsj",
  "13183": "1S3L4TCXKE7JgGs4F5qzTQbwa_1_SAgcT",
  "13208": "13i_o-0i7mBfW5pcy_wN3lP7B2QfB0_r-",
  "13209": "1BYshvekcXxugOHKqcOSuu4K8Qm8EBUh9",
  "13210": "11pwl5HXpv0fryptOBcGPFImMZhJH063x",
  "13211": "12OiasrzHjRlkgiJmoYk9UMlTtyeGsBnc",
  "13237": "1Fk7dEypEUucOwkAGchObWuXnDR_e8NGw",
  "13238": "1PjBq13HFwkWo8iXZVdsBi2FsuZoH4XER",
  "13239": "1BOWbQPhGLEP_DI-QMKs9XHnz2cPUPgDa",
  "13240": "1iQg6gEpUXjtQbXvu3yvNigMnfFcXLiML",
  "13316": "1kPmCLl_wvLvzkRYTgCvNUWyNOeNoj4DG",
  "13318": "1FiMK6AhruWHHJmdDV2s34YWdKimEbhow",
  "13319": "1urom4lzv5rBUnpFy9EvHRz1xKROSHBgg",
  "13320": "1NDLGHTSvOJIjjRT9Hbf1hXKOaB7B3F9X",
  "13442": "1fVFg7I0Kqm4JpOyB7B5Xqd8PoWlNWrE-",
  "13443": "1lCkKLMlRtRfgj84ua_KMZ3dNa5GIASm7",
  "13444": "1U2bsNmO6ph8l-G8nclSm9N7QI_r1frjq",
  "13445": "1APxiAnqktdllSs3r7BnJRGnJZ-ImjgoT",
  "13587": "1ED2TyLWpuPeYtG1bNT7qHMSCcD42nPVh",
  "13588": "1oNMAeVGZD8My9W3kcqGb4Ssty_q1zk1V",
  "13589": "1oRB_5LAEnj7ufEOQHOXFdtBFhrWqJH24",
  "13590": "1rql4_zPx9tb8Ar1PE53t6iSh3j1Ep4Bv",
  "13667": "1nyFFoRzd7AdB2AiOvyv5EfKdFvTlTHPL",
  "13668": "1n6Pc5QHOLBTZy_cEPbkbDYRzVbJwV1-M",
  "13669": "1GcOozRjwQVPyNjIiPzNcyuQ_IdPu18BM",
  "13670": "1Jl6qfeYEQ6PZOMxhEIuldTU1R74PQ0WO",
  "13840": "1ll6llA1nrKY6tfXgER1gVmmQmdxvOpuL",
  "13841": "1x-ku0ePoitRska7hT2CNdcItbUhXupV8",
  "13842": "1mh2AX14Qv2_rasTuj_TTxU0q7Z3GmptU",
  "13843": "1uIGX1QiedT5h_iK_dYp2IswOTwqofT16",
  "14070": "1s7XaAThWyybhEsHueNc5SPWB42zLwST-",
  "14071": "16Gy3Sbgrz2J30cCCJGop8IYUAKsJG-oH",
  "14072": "1LhZ8qMXicefU59Q5E8BCOy06kQdvy9Uo",
  "14074": "1Xh3rT8WsFejrFk44ujdIOyNVM4XcQlDu",
  "14321": "1HgPcCuco_y4ff3UsQpaEXdooSlEiqpgY",
  "14322": "1gD0DvoL-1wuWXNrjhCnLzJkNXeKNf9Fs",
  "14323": "1KbjCCKzvUHoqwFJNj956HYNkU_x4k1s4",
  "14324": "133B2dRd4FDY-VFplS7zg7FrsyI-_gFlQ",
  "14611": "1sNtf6IGziX_mYoA-U6p40upDtzGQwD6w",
  "14612": "1_mUDhNZiXebY_6nYrdxUOdZNOMwiAlTd",
  "14613": "15mkEY2SnTD3uPEWyH6eCZ68ew9LVuySe",
  "14614": "1pdrcDBTssWqMK5EBpjLxJywcOKkqkWho",
  "14642": "1dxlEebZvtuHSmdir4hxVuI7PIqcnpUYe",
  "14643": "1eJgWi3KMfaJ_texonWKcNuPLOGwZyIwt",
  "14644": "128YQ7EswWb5q86W6Us-ZpwePqp5AXhdx",
  "14645": "11jFVa7T-rRzz8zKAt-rLJ1-yWEyhZbsh",
  "26092": "1kqfdfuR05TG8caiHlOSMo0KepVbkwoc9",
  "26096": "1L9jTHrr9VbP1LF9-zSBUQ8b5a4yr9gCi",
  "26097": "1jVHBApxfzuUHvcuMan0Jr6WqJr7Ya3tl",
  "26098": "1grknSWhHFa9E1EnWH9JLRrA52_2xNAwX",
  "26099": "12kygGdgKmXcyUWJu-l9Mn7chwjhETbx4",
  "26100": "1Ojxh6k3DdgjmDLsyGvE3DAAMRqcpKhb2",
  "26101": "1oBu1fW-d4JistRaF7bVTrSosfTZKgzNv",
  "26102": "1kwkLujL9KwIgMcd4ixgP9IMDOGqOKWwY",
  "26103": "1DG_l91wfUoFeBbUkWRllWQ7s3Bv79sl3",
  "26104": "1AVeud6C6E--CxD2YUHz8Zfg9fvBNQtrn",
  "26105": "1ISq6-UFXC1821Cv_nZV5FgKYg82SV6Ez",
  "26106": "1JQ8_VMBV31CEtRX7v_gReNk4QHR2OGHD",
  "26107": "1oz5XIV3KeGgaYtNKA5zizYuLLD81CMdx",
  "26108": "1zfwUE93le1F33UUrJxXvZKaJ1EJT0uCB",
  "26109": "1NdbY9EMkS7Wxjd27m7Hrr9-xbgzBTuoe",
  "26110": "1zjQLjq8JE0mARVvqcJQc7BTtX7crPgOE",
  "156063": "1rj9MR93hWFvRWuNGH2O-hxMBCmq5eiZy",
  "156064": "1t32SkFz0ghEnGMCqY71U2oYs4qWU7y0x",
  "156065": "18fG1NGPOfErk4_XUJ850ZMqgHDSJY1ce",
  "156066": "1uGmdl6ivrwu3MWxDr489z5xfITrwEr7b",
  "158820": "1BX_sPv8qPQvfkSxYsJXsjoBTcCnKu5Zb",
  "158821": "1jhIySy518hl3UEzJcR04yUuWRCZszaM9",
  "158822": "1YpwbGbbGSr1CSkFgd2ylW6TipHAf4wvF",
  "158823": "1NVhN_jr9PP4CogzrS5kOlLVqvGUvBUtt",
  "161246": "1VthH7ksCS_VHLvTwsujSjFuqYkx9ov47",
  "161247": "1trw0seNYUKJ-RcxLFf5yd46wBfmYA-RW",
  "161248": "1KS3OAWXNptU3lmAk-Z0fTHt4vTYvJGgK",
  "161249": "1Z7oM3UC7n7Q9nvacf-s-dn0PEjWofECe",
  "163752": "1Inp7EbUQpUL1xWlHX-PlJGQlGfkD78O5",
  "163753": "1aHJ0ZUmyIJWnURVoDX7VosuiavarKYKq",
  "163754": "1RhLCKORX2gBaeKhgmFRDwW24qhCf_5bC",
  "163863": "1bGw_A-HjNZ_3MdNsWrBUVYPll_QV3UaD",
  "1696216": "1275NMum-mmR9Ix2GQOIJEC3Scu0LLNXe",
  "1696218": "10DuLmifqTXnrn6kWiCysD3419opxgoqx",
  "1696219": "1dbiH0kGFEXueg-nKnu9iDt7Kpnh6zBv8",
  "1696220": "1SLzUMyJ_-REsuhRtVnVg7ef3qf8ugBI3",
  "1703092": "1uPeXrwmgcrR-0FKDOQdfVJL34IM410U8",
  "1703303": "119l1LDwVdlW0cVpSNex-IDi0oWAjP4GR",
  "1714876": "1NpeZJk41WSVUqVcjOcCDDU21mQj7-g8J",
  "1715032": "1UjX_UN1hFwQ_1Se_amAgV_vQVxmKmSxQ",
  "1715033": "1vujCoLYXBuXgYuj7sSPvtUGVnFhy1lN0",
  "1715034": "1vVh40ST0szDV6Zd6gZnR2MnI-qjkcM_S",
  "1715035": "1tLwfEGIPZzq23Q66GxJBHvugYtIyCm2J",
  "1715036": "1bXJvRRxmaidseqoABreLlt_uBZN4aChg",
  "1715037": "1-6YmEd45xp8g_dOOJk1NIKYYK3YBqKhr",
  "1715039": "1ct1TESbh2xX3r0DCgpfRDkqLN7jpwQKh",
  "1715040": "1ipwOVM4h0E2Gs_IXNWc0-Z1khBILPVo8",
  "1715041": "1KriwY_FySXElDBAb0WskO4S2SqRTnLOn",
  "3127647": "1x-9tQzBOxARIzMnXYqXiqrry7B0TqHrf",
  "3127648": "1IfkR9hSKZGIcXlZhhq5ZHJuaZsxS609F",
  "3127649": "193nbcxdaRQXNE1PeURoWWgGBDDqVf5jU",
  "3127661": "1oHYf4bN4vD3QvNoIBBu_OGQTSYfHQGA_",
  "3127662": "1dca-m_hLmO3hLJlj9mewBuVmkkw9VEp2",
  "3127663": "12omZYPHfi53HZE-olMbr_qg5IcgSQ_VW",
  "3127664": "1Gqd4EP-ocdwQCbp_UsZ2XeZTqx-_t4wE",
  "3127758": "1soLkX1zztvuOJNsgy24Z9p1rwWsJbI0n",
  "3127759": "1s6Woz11MNnjL9plh3CZy5Dbo3apYMj6i",
  "3127760": "1TT5_0dWRK1YmJRTPyNX4CRYhbLGhlb0q",
  "3127761": "1uGJBUQIl1t2FIjVweV4lBrfMvx3A5fsY",
  "3127775": "1hlS94UKt17z-R-rCPqGVfjpBGa2waNWs",
  "3127776": "1G3JoJnZaXupdU8vbzjtNtlgrg0s6im4A",
  "3127777": "1O8zvJz7456ZeQwXxwo_yHiEykT__hGJu",
  "3127778": "1JgdRFd-w7TTDxzXY8xvyY5Fv41taKNUp",
  "3127815": "17DqVawsK1-beH66v9tIcPGpQgWrEaXNS",
  "3127816": "1Gf9LwI-mlibDvzUlTiQeF7miflCezf6V",
  "3127817": "1d7EX1_HIiHiVZpZrJu5We3Nqu6OhebJk",
  "3127818": "1DJkLsUMvPiKDodN0iKHLMZXKfHYwrsBv",
  "3127820": "1dx4xfoy7GYP7lBnyxYVinmB6TOG3jtO4",
  "3127821": "1Q_XmT2KV2J3T7dDkdAzAVDGQoGQRxH25",
  "3127822": "1SUomJIkha0ESC7QwCbk0tK6UE6yif09U",
  "3127823": "1kNN2Zk_R1e_UCKUFTNTZ9k51HwIQIhHn",
  "3127824": "1ProaCh4YghJia_0Ous1kcVAhpeObFmEV",
  "3127825": "1VSvgMp01UThRr1FIo2WIltUCaTE5kIaP",
  "3127826": "1rTpW8ghqgV8-SspcUbvRaxnOMWFy1uGz",
  "3127827": "14Eu88--NqXsAouQP_r1O9VJNXL4hpGE9",
  "3127832": "1LptWz209y616uCkgE-_uS-Dewo9IBK8X",
  "3127833": "1-FaLEOnO4UT56pT_7uOfot6-zPBmbNqb",
  "3127834": "19zca9bDXkj__sotjoqCEIFGlawOxe5mW",
  "3127835": "1Ie60H-huQRg7HH_thFIvCTpianF2VqKf",
  "3127837": "1spcwcrg-2jblecaPdrr9q-8310S-i5N0",
  "3127838": "1tKDGJ_eFA2XVcfk8x4OAWXkugqIhymRT",
  "3127839": "1A7dVN_3O_dyMsW4Yc6s7ZP9HfY30sJen",
  "3127840": "1Ql6J3cl47d1Bx6rou85oqw1ln46EMzHF",
  "3128580": "1_ncZOq8MXAz0txFHk79PGN4-EgLb4aks",
  "3128581": "195VoQp8KHRRKLRiOetLw7nQDPFtMeJDw",
  "3128582": "1Dsl12YZJT1jAGzgET2AyZmQr9BT8IhN2",
  "3128583": "1V_dzBerGAVByhjcnvs5XJmFh-ne6oy0k",
  "3128590": "1llnPENc7i9c1oWFZftikHVQkMEFHL12Y",
  "3128591": "1ocknKHdJWoRMtWisvDyiK3QrXpZvG8Sf",
  "3128592": "1itcAfHL_Z5Y3o4X5jq_0sEmHuQll9ghG",
  "3128593": "18M8R_9svC8Rrh8tRaQ1xdpvKXB9SrvX2",
  "3128599": "1oe3Tpt-CZbjQpmPc1sPmI4BM8uPS7Ed0",
  "3128600": "13KV_CLTMzHXSce1moYY3pJFjS3Fx_LTE",
  "3128601": "1onEh05adqyy6b2uGB2rf0_TQkyUat0bl",
  "3128603": "1ogVXUid9RilJSQzDUivHsmnkvkzlbFVL",
  "3128607": "1Hg7artnZEJpIQpU80zV5WyAxH5kPcHMv",
  "3128609": "143LIzxBl3AcSNMB-jiZFaCqmOSH2zM0H",
  "3128615": "1SoeURhalO3XOf7JB49QSjASH3AfriBFm",
  "3128617": "1lLzhLNNS0p9EhPLlqhpaT19fH_upEGbP",
  "3128618": "1XXQC4Ra46S9s0lAHMnebE9hCpqw4HIVn",
  "3128627": "1KqRIOuN0dUZu7rKrlaPmyfXo0hvBMPj5",
  "3128628": "1edTKC0qh89oHnHGDMexdN0KQShoVFf-O",
  "3128629": "19_IOp0nRSoc-9bVVjZWuivyoHXoKt1v3",
  "3128630": "19r3xdsS9uHZ5fp10ECPb8Zagu22souQr",
  "3131415": "1enUA3oTkor_97hpMKJt-8c7QAmjlLnOL",
  "3131416": "1htmJI0Ep-8OQvLCzuAM_iEDm78Pw1yCR",
  "3131417": "1rjDzpD470SW2dn2NFj6AoClgc9-5vAcH",
  "3164532": "1fOaOOS4JoilkcBqmjSSv7fL7QkDD0udB",
  "3164533": "1rxAKYRCltXIiG5EHkG-Fi42Ye3VZEHFa",
  "3164534": "1noqPI2ThvhwgApU3sSa6JXIBH-YpcUxQ",
  "3164535": "1NYOyL3MR85HWrBq9OGyUz0meETwHjG2Q",
  "3164538": "1I3uCFF9ht2oQgIyFk0OhQUfWgaQqYC-b",
  "3164539": "1fqwdDgsfzVklydN7DvLXIMygRb2ydTTw",
  "3164540": "1Gwx-6jH0dMdLDxeTOgZUBwMzHutSBtYj",
  "3164541": "1etAYyzsUxryuNYBnOSZout0vE8PgPHg4",
  "3164542": "17HjFLMRhFotzhKGujWONOZ0SwTD39WeR",
  "3164543": "10vtJ0cuCA1KN0ga5SSxh7-XMXHy0SVrU",
  "3164544": "1ZYAiAny40VqaaKURMPleQ7ZGxehSQPn9",
  "3164545": "1UjN2UbiimZlAoBUH03PpveEjxHBjEZGg",
  "3164546": "1w_j1WZJpoeCJILi-Tjg0KRBq9EcilXir",
  "3164547": "10pn_Va3lt1Jto9SZgpc3K1ChtOWf6tu9",
  "3164548": "1g0VgL1xxi2GYPSCqasEOu_cVJAuN_8Xn",
  "3164549": "1675y7lbVTr991i7qrtlE2iNwScOOnkzo",
  "3170388": "1OaEAUlCx2MoQNixcrPQ1CrxwiFctUNN6",
  "3170389": "1gA4QEhvCxl_Qw3-FcWhlPwNW02xZVW-R",
  "3170390": "1VuM00XBG9VlLnWhwNh1eXAHmI8nhEYtK",
  "3170391": "12OVaUMWGzW-nZF6cK75rjd0vDd2Lg3X2",
  "3170392": "1NzhJHKq8r5n9Ackh6pTfq-Ss83Pf6K85",
  "3170393": "1l4Q0clR1QQlhEr3YZHv2qJccOmsjzIy8",
  "3170394": "1G4rZd9G6eQLyoqKyoyqtY54rH0FWeufz",
  "3170395": "1iLhcx3dh_4ZvzkU0QzLxeN6VxsVTN3_Q",
  "3170396": "1QJoHIymwK_pbnMYfVEVFcW7N4ywt0sd5",
  "3170397": "1EXXktwk3n0O0YhxBN2vkn_k-5R0yVPTw",
  "3170398": "1R9zWU7E6OMDLC24oinNMF1heUvWmdLh4",
  "3170402": "1OPOHmy7lw2nen2UxPCpgRT8fosUROZiC",
  "3170403": "1p0-Hc9fDra7EL3uduCqMv0Hj0Zu3IBrX",
  "3170404": "1n8aC7Ho6XoO-t8Q493kYp8R4uV1V22hq",
  "3170405": "1p7Tt_0OisVZ5bISNYvxGe8Wgngz17AWm",
  "3170406": "16w-AaGlDjoG0KNl3PEC8-hxIwW7XV-wo",
  "3172189": "1I2P71Lt6bapjPLn9tveY1QWzV7jEKcGb",
  "3172191": "11-c9dqT0amUvoRoPM7WiXrI4xVLJBURB",
  "3172192": "1t3RUN43n1vylldvU5zDRl04oWGFZKLfe",
  "3172193": "1s-SL4L5JDrrR2l1WuYu21lUY7ZnnixHD",
  "3172194": "1HGNPISQxfQ4cTDrGhduuIuk1oVKY-bhA",
  "3172195": "1amk5YeL0PsbdkGdpnmhQAHlFWR2LE_ET",
  "3172196": "1rXmhbFTUnO0VUSNkHgcni0_MG7avl4CZ",
  "3172197": "189QkLyfwSMPeRoURyyJBiUBRitV1nD_g",
  "3172198": "1kMBiub19s6vhzLsX4Sm9DQbAr9ttkcmM",
  "3172199": "1ZJC1ks_PQ0GEAopJ8sEDT2ObIUPiIGea",
  "3172200": "1U55aQx60XYMb2xF143dQkfP-r6iwwvVS",
  "3172201": "1rZ5GliOIaCkeVbaZ0ZBVjh74ljEOxtUG",
  "3172202": "11BVzEm4jbO4rmxyLMOwMps0r2cj2J7__",
  "3172203": "1M7kDYTgw0gG3GLZczTJ5pJNexpVHIblt",
  "3172204": "10hl7QFOCw-AcMwFTrbJ4l_UcfopRcu2N",
  "3172205": "1LoGcp4l58U2jmSxpnBcoHEVkr0FiFArG",
  "3172208": "1qcYGWOaFd4oo6dCspDsqEM6Hpl7sCfNX",
  "3172210": "1979qVi1WM92aEbahJke3_Yx7jjqZ01Sj",
  "3172211": "1JvMN45TAF0CbvM3B6-zgUA-IMcnCoDhS",
  "3172212": "1WTv_-bgVnq5BK0F3IvhR538puWj_zI6j",
  "3172213": "1jov44T5fl_SwiJbmytqfkaeRvgOdIwR3",
  "3172214": "1v4q0rr9Gel29qsZBbXmoZxhSi7c_wKTH",
  "3172215": "1B0oYYGW4ciz-vBN99aFSD6xBJDUWGAhZ",
  "3172216": "1SglWS6xPkVo0CJMrPNDNP_ljd1EnZuhe",
  "3172217": "162lcf6JHvSSLCFdk1FAyX6vrG2wGnnHe",
  "3172218": "1A8qNFzH5YAxChEtcvYotEvgaDo5O_H4q",
  "3172219": "1yA_LPFO0jJ8JkehrzUHAAkgdW8lkUXua",
  "3172220": "1Mo8rC2mpM8GACYAzo9qdH9-0D8Dcp9jq",
  "3172221": "1rl7mEtB-h90i77_EF_cIQUEqozdZg324",
  "3172222": "1DpBqQQLUMWismyuKtoGQG3ZrxojASxzC",
  "3172223": "1Z_qVgaCWNlY0i8eAs8SOjbdZfEPbG5AO",
  "3172224": "1XTOfTXUhfdGAoKwEGc94426HPJimya5Y",
  "3172225": "1oFuWOSX7DwL-as5zAsfsRa4SmUni4M3n",
  "3172226": "1C_61f_IEJECG6wJ5SIQIfCZj3KG6lUMi",
  "3172227": "13w0_l4I_LWiFHo9JOCtx0cI2O8RcX6JY",
  "3172228": "1BY0rIgIXtqpoOggw7uiLejBBGrSD5H7x",
  "3172229": "1301xqGgPNippQ0g_MyvzxQx2ec_5yB0V",
  "3172230": "1EHKO5asKLJOHGyZlL1m0nP2bJXjRJbf1",
  "3172231": "1VpZ4DHS9QwqyzylUaA1u8BEUvazRdvrj",
  "3172232": "1nyJQDleheluJcZ2rJhXbkHTD73agnM-Y",
  "3172233": "1xXdQioEx5w9qzSQnGimUAP_KkTbhiCVm",
  "3172235": "1GfOkU1oGsPcTwUHKJ-yknUpmjkFC8OJl",
  "3172236": "1gsnCpbsHeXf3m2CQHMBjFI2_mQKSneIm",
  "3172237": "1KPBety55S_qP7uurA1awXfZ3HSnd6ECJ",
  "3172238": "1dZYh1QFsdLTH6UPb0F54ON2oBsVbP2fs",
  "3172239": "1R2tUmaIO-jyK5K9p4nQlNM0D_i30fpWP",
  "3172240": "11ABkbIccEYa6n74VHwLvUUK_DtK92w7J",
  "3172243": "1hx4hHJxszTyJ0nn-thkjUVGYgAvmpdbO",
  "3172260": "1gb4hd1gEpnniCs6DwBfwV3hWMgyp3qec",
  "3172261": "1RgH02lCTaQcoCgeVP-5QawGQVOaeqnUy",
  "3178700": "1bc1QavnklqfC0JeCJjSDv88OTvet5BgX",
  "3178702": "1ObWZiaspSTxcxq32NfPwf4O2-eX7Bhw8",
  "3178703": "1iLSLOO-oRzin932NE2fuT7Ym7nTXtI2d",
  "3178704": "1XeJxSItRRJViXbS0ugpUyOIBtSb_evQQ",
  "3178707": "1nQO1hqgJgo4XZwIBr4CX6RaxsByXPVUB",
  "3178708": "10wCRlLduNaANYEbQYoUngnE34iHubg76",
  "3178709": "1NkICBvpNeOv__0MINprnrHjSfx3zS_2n",
  "3178710": "1ncVNW4_9jAHLJF_CuhgCPkPB8EqsLzfX",
  "3178711": "1yvKUFDk1KgUlhuYEIA_-Tfz9M5gvXntt",
  "3178715": "1MaG8sNCC249vhRGPXLyR0j4D6lp7BFBW",
  "3178716": "1S0Su9mue08R2vcj4jt-Uk4WbS3x6N98y",
  "3178717": "1HPuKooGk0IgXn-ITgtzvW0QO-dLXb-LL",
  "3178718": "1r0ywCyA0RfXOJS4hNp0uihvsm0IIzXGJ",
  "3178719": "1vlPZy8N-c6KZ46P2bn4MKg2k3ypjvBN1",
  "3178721": "15SEYNJVSyf2yMlQ0uGdPuXJH7MM481a5",
  "3178722": "1IWtgM7DUHqOzx_jmepZ6pPiwKBb4P0h9",
  "3213757": "1zyedoYphm-3Kz_Vm1Vlp9FPTkltPFthL",
  "3213758": "1nMuK44Zi61lLmRnLMmzsjt-k2MsLcM0s",
  "3213759": "1NLHihridSOGVNmP4q3ifnNeF8NKamYlN",
  "3213760": "1Cz0bRzwVqNJ-VlI5wwLGWp0qUR8wBciG",
  "3213761": "1s1wUHexTT9WYlkXMsDNPS5ApoVnFeXw5",
  "3213762": "1z7er8G8JRPL3S4hy34tc3iV22SWd2JbV",
  "3213763": "1de2sQuIKcO0DJVntbI9wrn7uHE4vxe8w",
  "3213764": "15iB9cp-StSoRf3fkdcK6wJu9-r3gPpAd",
  "3219130": "1SQieYLioBc7s_K8iSzdnsZyeNyDX9zDU",
  "3219131": "1iBIO0ubDj_pItzYWAG9WNG8wADcP7J19",
  "3219132": "1nyuYesmkiQhqy-EN5uUx7rwjIOBudI4x",
  "3219133": "1UqerdPi8h9rIsrYmdhelq5Nqe_M_UqaM",
  "3219134": "1iLBv-gHdiUtWPhT1_PbnWWAyokh7Bbn2",
  "3219135": "1i2gweaaQEY4AumLN16jTV8DxXKl2qkeJ",
  "3219136": "1QgiC7DUXXmHwSfDhMu_ZKXQuWd4cRgwa",
  "3219137": "10ccFGYkjzZA35ssdlef7fC3WYCZt0D4y",
  "3219138": "1JHpUwAQ8HePUF_wF_ns25SEvSHJsou_8",
  "3219139": "1HiIOYsZzgF148OiSIpE7j078fDaxmWkG",
  "3219140": "1ucnP9_I7Oa6HefPhFN7IOor0EFz9qT7Q",
  "3219141": "1rvto8Cf4srCGXBm57otfXjydp6IoASif",
  "3219142": "1ALF2Acx2RpcqkEolxH90fEclZB4X2Ujc",
  "3219143": "1Yap9PYETRTsxasQsNflh29iWyKLnZb2N",
  "3219144": "1z0bCtTNtJIQZTRi4qZGWD_FI_1IvbO_4",
  "3219145": "1PCxxnUTajdaGe2rZ9bprATFek8xQDuM8",
  "3274322": "1O6c4lwys3sxjF2VolyNnyHkuq5yLHVM7",
  "3284350": "1ep491KZLB9dQLuaVjFEB_rGXDVV_POqE",
  "3284359": "1S6v0-r7h9gWg8x3vWdYuU--LCHhEg7Lu",
  "3284360": "1LJwr3bnevl2aRA2ZTT5pF0rkkkJ83u5x",
  "3284361": "1dB2KkvINPlJmHzBYof2uQxFaoqzwDaPB",
  "3284362": "1j2t7L43C8UgVJk8Ab0jub0-_ciSkSwHB",
  "3284370": "13rjeK-JhzKt497su0DfYznS3mT0tLhbS",
  "3284371": "1sE2rx1OHRg2YcFaAP6NLlzqSIbJ9gyZy",
  "3284372": "1_t-sqxG_saMgvqrP_RW0mvQ_DR2tRl_u",
  "3284373": "1QD2VlM9b9vIl06HyFQ8_-SWYvHoHG3Yy",
  "3284383": "1mtkRGO1vOvqnjgviK7o6bKsL228_zD6Z",
  "3284384": "1bcijtGazuCehp4Oag_GOPZB-ICMlc5X1",
  "3284385": "1IY32qB5Z8N_5IRRBNaghtl_XYcEjFjz1",
  "3284386": "1-74WaS1_c74DnZ4saQXzOLZFaLWuUXyk",
  "3284397": "1gahtjVsEOdsUFop7Eff-MJGRlwzKaIdQ",
  "3284398": "1zNH0QlG6BsdaDpHUtTxvarSBE1wG_sdB",
  "3284399": "14IM8YyytLYGyotBHmCRjkWxgnOPh3pcM",
  "3284400": "1brS05MBcPWcmJVMMCD8XPrCwtt69McbN",
  "3284410": "1vSpJ4dejnJmZAa8jTgXMeD9tnj3S36Wq",
  "3284411": "11MtIKiQmgu3odj4xCECx8n6dq8-XrQKf",
  "3284412": "1OwiI3TrrM1tDzvx8SGcuX0EeYar9EDPk",
  "3284413": "15pykM0bX2OEWKSgVvCXfgRSgt3tqbPON",
  "3284420": "1eAt7kGnOOIr_zWI98QsdYqfhO7T2LQqb",
  "3284421": "1GuiSxcCH84fbA8vh07XAtMpYV9wgZATK",
  "3284422": "1MUJeT9G8CpBAZ7UwsXME3Pha6KNU5FMt",
  "3284423": "1q-2UGCEiVHmJeoRbc_JEsEGEPqNP95M3",
  "3284434": "16fH3WlTSNwrz2ktUDNOVSBkuPPGZw9tW",
  "3284435": "1MGb8NyNuDAf1OP-kStu7V2obHNDcnJ8K",
  "3284436": "1XaQnU75oA1SXqgjACQmGIJJkhrcET-8k",
  "3284437": "1FIaSYQXYZThDd3q-AgUthIXe-fhJrrmC",
  "3284445": "1s4RTtJ-NhO7c4W5RnqUPkwN9hOi3jxGa",
  "3284446": "1MVUZnyJbok2wsROiRlxLALRlKYl35o1-",
  "3284447": "1ge7UjlhdQ6Xr0g5lwvTYPUveGxKU9I8z",
  "3284448": "1fBJFABP_IWA65r_7kaM1W0lsexVjcJgr",
  "3284458": "1pu8HCjDVn2u1tMDOwHW9hE7kHBk6nwvb",
  "3284459": "1rrTdbsQoot0fppjK8_91xNG9nskYnfP9",
  "3284460": "1zBU-xKvoEMbNQME1ZfEt3CpBqr6YkR5p",
  "3284471": "1icByLqX54PKnmXAIIHiMsDTUIdHBPIbQ",
  "3284472": "1NZyvusxu0t_eAc0RefD2mcpAG25WKOHf",
  "3284473": "1j70SOmbR_EIbtXSAhM5L85sfw_iYm_Uw",
  "3284474": "1LydtDKdg_jzumKvMiI97cYUU7FdywbiZ",
  "3284484": "1ryRe_WJ7LqxpO-AyimkjqXVywH5ISFDg",
  "3284485": "1l63WZiBoCQyQTtNrmYyYh_WugBi0bYgK",
  "3284486": "1WvpytqYjoK5iV9nUyr1UncEN8ttUO33y",
  "3284487": "1pQZDfqBGuA4kmoPPApxok8KXGJf0XYJg",
  "3284498": "1e-YpYmv46SgToLrFqzv2AvlFn2oQnbn4",
  "3284499": "1_P7xLBBU0o0ZlsA0K2r3PsTXveE292Ia",
  "3284500": "1RSyQ0BSWT172xxPV83GIpzopLVep_W8W",
  "3284501": "1vBJ2ISwtAW_LKIDQj1M6bnd_XYTYt3CL",
  "3284511": "1V9_QEVyr_cPxzrJN0Hic9WBTLq69PuW3",
  "3284512": "1u3R4QYLD2n6VWAUSeFNiXrLsMOY5oYP7",
  "3284513": "1N7hYmK40jYSLZKBPHs6Vy7K5XVLlGVsW",
  "3284514": "13lk3uL6Ofdaua5YclsHyudA4L2v002XR",
  "3284524": "1N1Dx19JTrS9oOuiXNbPn83yTunwqj73p",
  "3284525": "1pzzjBL1B2h3V6cDnUt_zv9_mCkM-EXz3",
  "3284526": "1p21RrIGDYYQOc4KhbpwIFnQM_UwnX-63",
  "3284527": "1N6p68zuf_x8FCo0gi2mjh9aZ62xMOOR1",
  "3284537": "1nyMXRf0d1QP9XwoNSs9eigA8WY8BhcoH",
  "3284538": "1JxwPS6LZgscEkx7A-SUOthdGkMTdWald",
  "3284539": "19j1iLU0gMeBWnwhbquOSCOjZ1BaX-pac",
  "3284540": "1fthLg6vV0COF9keGCv19Mv_sIZpq93yg",
  "3284549": "1hnqJDOnf9xSrQm6ynadHBKisEVOk7S6z",
  "3284550": "1LX5DghRl3KmwstrOEW26KNZbSjZIhwBz",
  "3284551": "1nhjsIyWfi94UFPF-QUtHrQgfs-i09O7n",
  "3284552": "1Rp6-EOuRo3HP7azQ9mXuLgpNkZM44GX7",
  "3284562": "1hj_61YHMWRHzCo09wyqrkVoS-Sr_Je-2",
  "3284563": "193pwDvbINTHSKbZHC931SZYIh3C5N-xO",
  "3284564": "1NyqJEMCZal56DjFer_t4SZxX9HNN20fS",
  "3284565": "1DWkoWIXdy70s6UoSJ0EHw7pMD5UBQk0L",
  "3284575": "1ysvLyEIvfpC6cuHRIWntuEmOYBwAMWis",
  "3284576": "1tejQDFkKFQP-ctOVrx0tBc_cBTWLnAcZ",
  "3284577": "1k_TzdyvLY-7I7qd2jOfbPX7WQJZYpr3m",
  "3284578": "1Vjlbt-muHwjU1Iyexdg6OFbA_GPnqMWV",
  "3284588": "1wkgD2LPd8qlKHPTOUsU2NQGbt_0JVWQL",
  "3284589": "11JlOoksNUquB11AZMlss6-2cxVEXSH6p",
  "3284590": "12Lay_3QO6z0JofGcwtqk0gOZC3q19p8T",
  "3284591": "1sPw5YVPpMrgSpdFDHwcUtNvQZ3MytSx-",
  "3284599": "1ZFQDoHF2UVYi8vHAF8PyeZ_OYzkrADm7",
  "3284600": "1-S_VgwOBCGA34SqarmR-Sx-H-5nB_9pN",
  "3284601": "1K6CzNhdqaGy7_FIPASSaACZ1f8izNQnQ",
  "3284602": "1olBMtdBDPKEAAnctA9j78htHAT04mCvx",
  "3284614": "1nTeQmadfRoahcZF9bepNjCGitjQJWplj",
  "3284615": "1NHBcJoLNAZLCJcRGcADigkrDvTUj_Jz9",
  "3284616": "1b7sCd5JOcBXc35QW7uYsNl9BzwAtYqMc",
  "3284617": "1GvZVu02NrXCIRZ37-dDRU_1ZXCMYFxps",
  "3284628": "1zpIkTWRqFXTs_9xdq1KpYjmS5cnq32qE",
  "3284629": "1CsEVRooERJ9GDsgZvMlhYGfBwKSNXc1q",
  "3284630": "1Hx7GTASjqqjyRKh1E6SfqmKWRGtlmmW8",
  "3284631": "1Zl-FCwSexYA16uubrn46mw76RelLFZfS",
  "3284643": "1bpOFle9s2f0IL3fAdJHzBaQmMPagc_Q6",
  "3284644": "1FEqMJxZOoP7ogCdSMWJWIxaD-d4Qwmw3",
  "3284645": "1VgHfgoQVREm5hMzpmOyJKoKLS7EkHkIb",
  "3284646": "15uovFqilQ-JCzgukdI7r64ma4xH0T2JO",
  "3284655": "1iG-T0p4hj2tvywUlauuH9P5sGh3evMec",
  "3284656": "1btP6ZYUJYQfLw-Oxbyv4qVZthi73ZTU7",
  "3284657": "1ZePAdfMoaVUMoWwm1-fK9-uMWPkSyAbH",
  "3284658": "1qVPNY6d1ZFrI8M5P4ATKV0YVvQ4TWJ_r"
};
  const skills=['listening','writing','speaking'];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const get=id=>{try{return JSON.parse(localStorage.getItem('mf.practice.'+id))||{}}catch{return {}}};
  function release(){
    if(recorder?.state==='recording')recorder.stop();
    stream?.getTracks().forEach(t=>t.stop());
    stream=recorder=null;
    if(playback) URL.revokeObjectURL(playback);
    playback=null;
  }
  function stop(){
    generation++;clearInterval(timer);release();
    root?.querySelectorAll('.px audio').forEach(a=>a.pause());
  }
  async function fetchData(path){
    const r=await fetch('practice/'+path);
    if(!r.ok)throw Error(path);
    if(path.endsWith('.json')) return r.json();
    return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }
  const shell=body=>`<main class="reading-library px"><header class="library-header"><a class="logo" href="#">English <i>MF</i></a><a href="#">Mock test home</a></header>${body}</main>`;
  let illustrations;
  async function loadIllustrations(parts){
    const markup=JSON.stringify(parts);
    if(!markup.includes('<img'))return parts;
    const files=illustrations??=await fetchData('illustrations.json');
    const paths=Object.keys(files).filter(url=>markup.includes(url));
    const replacements=await Promise.all(paths.map(async url=>{
      try {
        const r=await fetch(files[url]);
        if(!r.ok)return null;
        const data=await r.text();
        return /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(data)?[url,data]:null;
      } catch {return null}
    }));
    let updated=markup;
    for(const pair of replacements)if(pair)updated=updated.replaceAll(pair[0],pair[1]);
    return JSON.parse(updated);
  }
  async function open(app,h){
    root=app;
    const gen=generation, [,skill='listening',id]=h.split('/');
    app.innerHTML=shell('<p role="status">Loading practice…</p>');
    try{
      catalog??=await fetchData('catalog.json');
      if(gen!==generation)return;
      if(!skills.includes(skill))throw Error('Skill');
      if(!id)return library(skill);
      const row=catalog.find(r=>r[0]===id&&r[1]===skill);
      if(!row)throw Error('Test');
      const parts=(await fetchData(row[7]+'.bin'))[id];
      const ready=await loadIllustrations(parts).catch(()=>parts);
      if(gen===generation)run(row,ready);
    }catch(err){
      console.error(err);
      if(gen===generation)app.innerHTML=shell('<p>Could not load this practice. Try reloading in an up-to-date browser.</p><a href="#practice">Practice library</a>');
    }
  }
  function library(skill){
    const rows=catalog.filter(r=>r[1]===skill);
    const series=new Map(rows.map(r=>[r[2],r[3]]));
    const v=view[skill]??={q:'',series:'',type:'',progress:'',page:0};
    root.innerHTML=shell(`<h1>IELTS practice library</h1><p class="note">Practice at your own pace. Answers stay in this browser and are not sent to your teacher.</p>
    <nav class="practice-tabs" aria-label="Skill">${skills.map(k=>`<a href="#practice/${k}" ${k===skill?'aria-current="page"':''}>${cap(k)} · ${catalog.filter(r=>r[1]===k).length}</a>`).join('')}</nav>
    <div class="library-filters">
    <label class="field">Search<input id="q" type="text" placeholder="Cambridge IELTS 21"></label>
    <label class="field">Test type<select id="type"><option value="">All types</option><option value="academic">Academic</option><option value="general">General Training</option>${skill==='listening'?'<option value="basic">Basic</option>':''}</select></label>
    <label class="field">Series<select id="series"><option value="">All series</option>${[...series].map(([id,title])=>`<option value="${esc(id)}">${esc(title)}</option>`).join('')}</select></label>
    <label class="field">Progress<select id="progress"><option value="">All tests</option><option>New</option><option>In progress</option><option>Completed</option></select></label>
    </div><p id="count" role="status"></p><div class="library-grid"></div>
    <div class="library-pages"><button id="prev">Previous</button><span id="page"></span><button id="next">Next</button></div>`);
    const status=id=>get(id).status||'New';
    function draw(){
      const found=rows.filter(([id,,n,label,title])=>(!v.series||v.series===n)&&(!v.type||n.includes(v.type))&&(!v.progress||status(id)===v.progress)&&v.q.toLowerCase().trim().split(/\s+/).every(t=>(title+' '+label).toLowerCase().includes(t)));
      const pages=Math.ceil(found.length/18);
      v.page=Math.max(0,Math.min(v.page,pages-1));
      $('#count').textContent=found.length+' '+(found.length===1?'test':'tests');
      $('.library-grid').innerHTML=found.slice(v.page*18,v.page*18+18).map(([id,,,label,title,,,])=>{
        const s=status(id);
        return `<article class="library-card"><p class="note">${esc(label)}</p><h2>${esc(title)}</h2><div class="row"><a class="btnlike pri" href="#practice/${skill}/${id}">${s==='New'?'Start practice':s==='Completed'?'Review':'Continue'}</a>${s==='Completed'?'<span class="save">Completed</span>':''}</div></article>`;
      }).join('')||'<p>No matching tests. Try clearing a filter.</p>';
      $('.library-pages').classList.toggle('hidden',pages<2);
      $('#prev').disabled=!v.page;$('#next').disabled=v.page>=pages-1;
      $('#page').textContent=`Page ${v.page+1} of ${pages}`;
    }
    for(const name of ['q','series','type','progress']){
      const el=$('#'+name);el.value=v[name];
      el.oninput=()=>{v[name]=el.value;v.page=0;draw()};
    }
    $('#prev').onclick=()=>{v.page--;draw();scrollTo(0,0)};
    $('#next').onclick=()=>{v.page++;draw();scrollTo(0,0)};
    draw();
  }
  function run([id,skill,,,title,url],parts){
    const writing=skill==='writing', speaking=skill==='speaking';
    const key='mf.practice.'+id, state=get(id), answers=state.answers??={};
    let pos=Math.min(state.pos||0,parts.length-1), since=0, serial=0;
    const partName=i=>speaking?('Question '+(i+1)):((writing?'Task ':'Part ')+(i+1));
    const clock=()=>{
      const secs=Math.floor(((state.elapsed||0)+(since?Date.now()-since:0))/1000);
      $('.clock').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
    };
    function save(edit=false){
      if(edit||!state.status)state.status='In progress';
      if(since){state.elapsed=(state.elapsed||0)+Date.now()-since;since=Date.now()}
      state.pos=pos;
      try{localStorage.setItem(key,JSON.stringify(state));$('.save').textContent=state.status==='Completed'?'Completed · Saved here':'Saved in this browser'}
      catch{$('.save').textContent='Storage unavailable — download your work'}
      $('#done').textContent=state.status==='Completed'?'Resume practice':'Mark complete';
    }
    root.innerHTML=shell(`<p><a href="#practice/${skill}">← ${cap(skill)} library</a></p><h1>${esc(title)}</h1>
      <div class="tools"><select id="section" aria-label="Go to section">${parts.map((_,i)=>`<option value="${i}">${partName(i)}</option>`).join('')}</select>
      <button id="backPart">Previous</button><button id="forward">Next</button><span class="clock" aria-label="Elapsed time"></span><button id="startClock">Start timer</button></div>
      <section class="panel"></section><div class="tools"><button class="pri" id="done"></button><button id="export">Download answers</button><span class="save" role="status"></span></div>
      <div class="foot note"><span>Self-study · No automatic band score</span><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">Original on Engnovate ↗</a></div>`);
    $('#startClock').onclick=()=>{
      save();since=since?0:Date.now();$('#startClock').textContent=since?'Pause':'Start timer';clock();
    };
    timer=setInterval(()=>{if(since){clock();save()}},1000);
    $('#done').onclick=()=>{
      if(since)$('#startClock').click();
      state.status=state.status==='Completed'?'In progress':'Completed';save();
    };
    $('#export').onclick=()=>{
      const lines=parts.map((part,i)=>{
        if(writing||speaking)return partName(i)+'\n'+(answers[i]||'');
        const div=document.createElement('div');div.innerHTML=part[0];
        const seen=new Set(),list=[];
        for(const el of div.querySelectorAll('input,select')){
          if(seen.has(el.name))continue;
          seen.add(el.name);
          const numbers=Array.from(el.closest('.question-item')?.querySelectorAll('.question-number')||[],e=>e.textContent).join(', ');
          const a=answers[i]?.[el.name];
          list.push((numbers||el.getAttribute('aria-label')||list.length+1)+'. '+(Array.isArray(a)?a.join(', '):a||'—'));
        }
        return partName(i)+'\n'+list.join('\n');
      });
      const a=document.createElement('a');a.download='IELTS-'+skill+'-'+id+'.txt';
      a.href=URL.createObjectURL(new Blob([[title,...lines].join('\n\n')],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
    function show(i){
      if(i<0||i>=parts.length)return;
      if(recorder?.state==='recording'){
        $('#section').value=String(pos);
        $('#message').textContent='Stop recording before changing questions.';
        return;
      }
      release();serial++;pos=i;
      $('#section').value=String(i);$('#backPart').disabled=i===0;$('#forward').disabled=i===parts.length-1;
      const panel=$('.panel'),part=parts[i];
      if(writing||speaking){
        const group={part_one:1,part_two:2,part_three:3}[part[0]];
        panel.innerHTML=`<div class="${writing?'write':'oral'}"><div class="prompt">${speaking?`<p class="note">Part ${group||'–'} · Question ${i+1} of ${parts.length}</p>${part[1]}`:part}</div>
        <div>${speaking?'<p class="note">Record and replay your response locally. Download it before changing questions or leaving this page.</p><div id="mic" class="tools"><button id="record">Record answer</button><span id="message" role="status"></span></div><div id="replay"></div>':''}
        <label for="essay">${writing?'Your answer':'Practice notes'}</label><textarea id="essay" spellcheck="false"></textarea><p id="words" class="note"></p></div></div>`;
        const box=$('#essay');box.value=answers[i]||'';
        const count=()=>$('#words').textContent=(box.value.match(/\S+/g)||[]).length+' words'+(writing?' · Target '+(i?250:150)+'+':'');
        box.oninput=()=>{answers[i]=box.value;count();save(true)};count();
        if(speaking)microphone(serial,i);
      }else{
        const [paper,sources,transcript]=part;
        panel.innerHTML=`<h2>Part ${i+1}</h2><audio controls preload="none">${sources.map(src=>`<source src="${esc(src)}">`).join('')}</audio><p id="audioError" role="status"></p>
          <div class="paper">${paper}</div>${transcript?`<details><summary>Show transcript</summary>${transcript}</details>`:''}`;
        const player=$('.panel audio');
        const errorBox=$('#audioError');
        const driveId=driveRecordings[sources[0]?.match(/\/(\d+)-/)?.[1]];
        if(driveId){
          const backup=document.createElement('a');
          backup.href='https://drive.google.com/file/d/'+driveId+'/view';
          backup.target='_blank';
          backup.rel='noopener noreferrer';
          backup.textContent='Play backup on Google Drive ↗';
          backup.addEventListener('click',()=>player.pause());
          player.after(backup);
        }
        const fail=()=>errorBox.textContent='Audio unavailable. Try the original link below.';
        player.onerror=fail;
        const last=player.querySelector('source:last-child');if(last)last.onerror=fail;else fail();
        const a=answers[i]??={};
        for(const el of all('.paper input,.paper select')){
          const name=el.name, multi=el.type==='checkbox', single=el.type==='radio';
          if(multi)el.checked=(a[name]||[]).includes(el.value);
          else if(single)el.checked=a[name]===el.value;
          else el.value=a[name]||'';
          el.oninput=()=>{
            if(multi){
              const values=all('.paper input:checked').filter(e=>e.name===name).map(e=>e.value);
              if(values.length>Number(el.dataset.limit)){el.checked=false;return}
              a[name]=values;
            }else a[name]=el.value;
            save(true);
          };
        }
        for(const o of all('.option'))o.onclick=e=>{if(!e.target.closest('input,label'))o.querySelector('input')?.click()};
      }
      for(const img of panel.querySelectorAll('img')){
        const fallback=()=>{
          const link=document.createElement('a');
          link.href=url;link.target='_blank';link.rel='noopener noreferrer';
          link.textContent='Illustration unavailable · View the original test';
          img.replaceWith(link);
        };
        img.onerror=fallback;
        if(img.complete&&!img.naturalWidth)fallback();
      }
      save();
    }
    function microphone(token,i){
      const btn=$('#record'), msg=$('#message'), replay=$('#replay'),gen=generation;
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){btn.disabled=true;msg.textContent='Recording is unavailable in this browser.';return}
      btn.onclick=async()=>{
        if(recorder?.state==='recording'){btn.disabled=true;recorder.stop();return}
        btn.disabled=true;msg.textContent='Waiting for microphone…';
        try{
          const input=await navigator.mediaDevices.getUserMedia({audio:true});
          if(gen!==generation||token!==serial){input.getTracks().forEach(t=>t.stop());return}
          release();stream=input;
          const chunks=[],rec=recorder=new MediaRecorder(input);
          rec.ondataavailable=e=>chunks.push(e.data);
          rec.onstop=()=>{
            input.getTracks().forEach(t=>t.stop());
            if(gen!==generation||token!==serial)return;
            playback=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));
            replay.innerHTML=`<audio controls src="${playback}"></audio><a download="Speaking-${id}-${i+1}.${rec.mimeType.includes('mp4')?'m4a':'webm'}" href="${playback}">Download recording</a>`;
            btn.disabled=false;btn.textContent='Record again';msg.textContent='Recording stopped';
          };
          rec.start();btn.disabled=false;btn.textContent='Stop recording';msg.textContent='Recording…';
        }catch{if(gen===generation&&token===serial){release();btn.disabled=false;msg.textContent='Microphone unavailable. Check browser permissions.'}}
      };
    }
    $('#backPart').onclick=()=>show(pos-1);$('#forward').onclick=()=>show(pos+1);
    $('#section').onchange=e=>show(Number(e.target.value));clock();show(pos);
  }
  return {open,stop};
})();
