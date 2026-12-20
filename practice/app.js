window.practice=(()=>{
  let generation=0, catalog, timer, stream, recorder, playback, view={}, root;
  const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
  const driveRecordings={"11884":"1eDYWV8plpmQ62PMNzXAmu0llze3kgVe4","11885":"1Ew4QvP44h5oqr33H8XvD_PcJ06bd_bqd","11886":"1XJFxMic_Kxq-rdBSQPeuva9W27fJaNbW","11887":"1jrQGlu5GeQKnSN696qjyCmEYAevBdwgy","11904":"1Owjcwa7sFXeqm6dnEIph51_Ikdicgg5J","11905":"1D0yDoeYCvg_31Ln9Vj9Cz18MMqOxWvcN","11906":"1FJSfoDCJMa2_tZkeEidh0khveH0M2Zo7","11907":"1dXjB_fIQz1fyankoaQKmT31rP7egOeMS","11941":"1fIZO9HdzMF2XylrFRQsfAwo0XbKzxEW8","11942":"1FjyG71kMTC_vYZSlvoIkvCx_QWFaaDKM","11943":"1BuAW8imeYHj3Vz4BSf7kTk8c4JYs5ZmM","11944":"1HQ-BjV65C93hnVJMn9n6MqLsOlk2yPAX","11972":"1F5yxXm40HJv03dUSaXMKBLWUtPrqCjeL","11973":"1NdxhiCiw35TaF2igl1tjK3xdUGy8K5VW","11974":"1R2SpAA8iCvqhNGswN-BPPhd22Qxazp_Z","11975":"18pZqYXmxnW5XUgtEZvpr3Rg0XayQbXlY","12001":"1S05XzvrLUC1nnqECXy159klNjjNiyvIF","12002":"1rhrTbsTxNxCfbz4VDYN497W5g46GkzmG","12003":"1Q0de6Ee88HgNbbjsr5M5ZtTjlK5_uPCG","12004":"14cJG0tZOv5lSuVBQ9kYNwQzMJ0gBJE7i","12032":"1uvjRBjvsfQcxPojWwdlAt3gysqC-L4vP","12033":"1wBWYXPUzxvNOBlwUGxsFfA-u6bCEd3yT","12034":"12Y_t5EgHVa5alYiJF6VrPMSi1A9BHLh_","12035":"1IDhNBUEGaq-r4pyiHph2A5BLfvFrAega","12064":"1aVxBQWHdWChz8Iak8r873DturxtDoVXc","12065":"1b7jgrRFz1OhStFVpJOgWO99j-uLs5-Nm","12066":"13bDdy71l8RqMZ61vKV8UdwSIWvIBtohU","12067":"1TgqQqLUPZYa3C0-FaBisKrJ864L8oPr5","12097":"1laWCvwHi8-iQw2-qe8GnhXx5--f-nmxt","12098":"1EgvTcoSkEy9M_Y7uh6oJSYdrRDACMksU","12099":"1jy50spxSV2PZ2IFY9-oT8UelKVGAmXNC","12100":"1HkFebtwhoUyZGsr3nRrVjyb22KuVtuns","12127":"1-GvFue9FbwURw3O5PLkz9Dij3Yh3Y19J","12128":"1_yzIkyVpvKzdc54jEm29ucldQv7o23IZ","12129":"19lnXBe-lJ283fYdXKFXmvI6N12v6CLg6","12130":"1GJwV_KqlIG0JLRtDWSDOhMdRyzWx4sid","12155":"1yx7AHOLRD5OrS-Nzpd7r6kpjqkqs4hPq","12156":"1gIpiCehNdJkx09HSEcAXWr5y5EVcRiAu","12157":"1nYV2nTDXjYNXJa9BLTrXcEaLrG3qLojV","12158":"13gUaZHSP1RFkwRlPAJq_TwGBmK-d20L8","12183":"1MzdioFLUdmoYphEKh58SJ1s7oN7pZ-lI","12184":"12oT4gTNVbeqtE17zaWJkAPj5rpxXK2nF","12185":"1XTdnOL5YeGXbrBKHNfE2BFepOedNdHZJ","12186":"1cQksH5XeDt1HMfS3j94xy1EcbUGdx1UX","12211":"125SkeIH_GhSPHHMAChrzcxzIkg00rytB","12212":"1slFz57JHAM_3W7h0idPD_hInaf7ZDhxB","12213":"1mU5sP42n-SrpK98ibzPhuOVGXPUCvNQy","12214":"144Tl4_nLA0tTFB8D0AaTQEfMgQDo7RBV","12237":"1ty1lzX-CoBywtOUMtdjRXUqkiHGeDGvs","12238":"1sfvusJYS6LRUEu6lBAigJkPtg4T-Ar18","12239":"14zdWewhkNi-cx40_YyvBfsGsxdiqqTss","12240":"1Fxp-b1J4oyK01sdkIsu03CsTjb56NP5M","12410":"1BZHsXTTKNCsTgyi8J88_ZbZ8f4bAUa7n","12411":"1JXLxhpLfRJcB1NDI7qmTE_yf0-tCXsTI","12412":"17ImumB1BkSO69hAacGVznVfM6O5-Ol7u","12413":"1WQ-_QzEIveKmlC6jQNvmqHxUCzcDxjnx","12447":"1bp3mSX32otfU8Xr6BEPswUOfYDW27Xjc","12448":"1EcjeN7g2asLn0coKVtG1aWQmoZftlmqO","12449":"1uLzjjP4T5BP8WNPUHTGZHUdlMVSPAA3t","12450":"1mpUJr-2RDVkADZw1pue01WAXW4MTJHjZ","12488":"1JvHryKFzd8iKNZgDFPRSrLEmAcujbeJ4","12489":"1qb7sgXgftQDo3PGp-oCBncvVJ0peu2xH","12490":"1bAptOtHG0-yEV2axK_RcG8z6otAu-78s","12491":"1qa2zp1-7NfZnHS37KxEeK6YPLPdVphdh","12555":"10M0cuupNDrAFgq84AJM5KTs6I_YymvAU","12556":"1cWveRZI6pCdsqj_Cp4qjoecH3o-o30au","12557":"1QJtG9qD5Zvzlm8RNd_QhAZtlI6QPqxi_","12558":"10e_vN3rFtYyU-khVmhxMm0pxGV5HBp3n","12612":"1maTjfS5a67L0dtavmxdxEL5jxUOqZ3Eu","12613":"1DU9KED4pf0VIQYONP1yB0LCWPoWHmt0d","12614":"1VTe38tUNxrvTD-4dENsUlm8jVmOu83LM","12709":"1mSDuF2OUE3wuP2t0Dc-tkLU3-a-WQ8aq","12710":"1tNGC9ZuJp8VhWQbGEpWhEmz0aRlfzPhb","12711":"1iVRY7CVEGsdSWTRoKWb7QU_l78HcxDbA","12712":"1mR2UUOq53tIC0uxckA0fHRoterBeRVDB","12743":"1aOkvSavuMWBOWLab8GhmUEHZsXJw4WQQ","12744":"1cUf_-aqRUioRPpS0GQ_rToMjH5-xIZfM","12745":"1IsbZ0XAvN8IwBJ5ZRVbMFbzIit7kzn2q","12746":"16jHe6BufZFuGwJ3Gt89afQjd6ZNkHXWx","13180":"19t4RyOmiD6771u_U2UTof2dJA06kh6rP","13181":"1OXVamMwjPrV9LFdX59lsEOGDrscnInZ_","13182":"11YkN582redjKFhgrkAT8mSxKW4ZfIZsj","13183":"1S3L4TCXKE7JgGs4F5qzTQbwa_1_SAgcT","13208":"13i_o-0i7mBfW5pcy_wN3lP7B2QfB0_r-","13209":"1BYshvekcXxugOHKqcOSuu4K8Qm8EBUh9","13210":"11pwl5HXpv0fryptOBcGPFImMZhJH063x","13211":"12OiasrzHjRlkgiJmoYk9UMlTtyeGsBnc","13237":"1Fk7dEypEUucOwkAGchObWuXnDR_e8NGw","13238":"1PjBq13HFwkWo8iXZVdsBi2FsuZoH4XER","13239":"1BOWbQPhGLEP_DI-QMKs9XHnz2cPUPgDa","13240":"1iQg6gEpUXjtQbXvu3yvNigMnfFcXLiML","13316":"1kPmCLl_wvLvzkRYTgCvNUWyNOeNoj4DG","13318":"1FiMK6AhruWHHJmdDV2s34YWdKimEbhow","13319":"1urom4lzv5rBUnpFy9EvHRz1xKROSHBgg","13320":"1NDLGHTSvOJIjjRT9Hbf1hXKOaB7B3F9X","13442":"1fVFg7I0Kqm4JpOyB7B5Xqd8PoWlNWrE-","13443":"1lCkKLMlRtRfgj84ua_KMZ3dNa5GIASm7","13444":"1U2bsNmO6ph8l-G8nclSm9N7QI_r1frjq","13445":"1APxiAnqktdllSs3r7BnJRGnJZ-ImjgoT","13587":"1ED2TyLWpuPeYtG1bNT7qHMSCcD42nPVh","13588":"1oNMAeVGZD8My9W3kcqGb4Ssty_q1zk1V","13589":"1oRB_5LAEnj7ufEOQHOXFdtBFhrWqJH24","13590":"1rql4_zPx9tb8Ar1PE53t6iSh3j1Ep4Bv","13667":"1nyFFoRzd7AdB2AiOvyv5EfKdFvTlTHPL","13668":"1n6Pc5QHOLBTZy_cEPbkbDYRzVbJwV1-M","13669":"1GcOozRjwQVPyNjIiPzNcyuQ_IdPu18BM","13670":"1Jl6qfeYEQ6PZOMxhEIuldTU1R74PQ0WO","13840":"1ll6llA1nrKY6tfXgER1gVmmQmdxvOpuL","13841":"1x-ku0ePoitRska7hT2CNdcItbUhXupV8","13842":"1mh2AX14Qv2_rasTuj_TTxU0q7Z3GmptU","13843":"1uIGX1QiedT5h_iK_dYp2IswOTwqofT16","14070":"1s7XaAThWyybhEsHueNc5SPWB42zLwST-","14071":"16Gy3Sbgrz2J30cCCJGop8IYUAKsJG-oH","14072":"1LhZ8qMXicefU59Q5E8BCOy06kQdvy9Uo","14074":"1Xh3rT8WsFejrFk44ujdIOyNVM4XcQlDu","14321":"1HgPcCuco_y4ff3UsQpaEXdooSlEiqpgY","14322":"1gD0DvoL-1wuWXNrjhCnLzJkNXeKNf9Fs","14323":"1KbjCCKzvUHoqwFJNj956HYNkU_x4k1s4","14324":"133B2dRd4FDY-VFplS7zg7FrsyI-_gFlQ","14611":"1sNtf6IGziX_mYoA-U6p40upDtzGQwD6w","14612":"1_mUDhNZiXebY_6nYrdxUOdZNOMwiAlTd","14613":"15mkEY2SnTD3uPEWyH6eCZ68ew9LVuySe","14614":"1pdrcDBTssWqMK5EBpjLxJywcOKkqkWho","14642":"1dxlEebZvtuHSmdir4hxVuI7PIqcnpUYe","14643":"1eJgWi3KMfaJ_texonWKcNuPLOGwZyIwt","14644":"128YQ7EswWb5q86W6Us-ZpwePqp5AXhdx","14645":"11jFVa7T-rRzz8zKAt-rLJ1-yWEyhZbsh","26092":"1kqfdfuR05TG8caiHlOSMo0KepVbkwoc9","26096":"1L9jTHrr9VbP1LF9-zSBUQ8b5a4yr9gCi","26097":"1jVHBApxfzuUHvcuMan0Jr6WqJr7Ya3tl","26098":"1grknSWhHFa9E1EnWH9JLRrA52_2xNAwX","26099":"12kygGdgKmXcyUWJu-l9Mn7chwjhETbx4","26100":"1Ojxh6k3DdgjmDLsyGvE3DAAMRqcpKhb2","26101":"1oBu1fW-d4JistRaF7bVTrSosfTZKgzNv","26102":"1kwkLujL9KwIgMcd4ixgP9IMDOGqOKWwY","26103":"1DG_l91wfUoFeBbUkWRllWQ7s3Bv79sl3","26104":"1AVeud6C6E--CxD2YUHz8Zfg9fvBNQtrn","26105":"1ISq6-UFXC1821Cv_nZV5FgKYg82SV6Ez","26106":"1JQ8_VMBV31CEtRX7v_gReNk4QHR2OGHD","26107":"1oz5XIV3KeGgaYtNKA5zizYuLLD81CMdx","26108":"1zfwUE93le1F33UUrJxXvZKaJ1EJT0uCB","26109":"1NdbY9EMkS7Wxjd27m7Hrr9-xbgzBTuoe","26110":"1zjQLjq8JE0mARVvqcJQc7BTtX7crPgOE","156063":"1rj9MR93hWFvRWuNGH2O-hxMBCmq5eiZy","156064":"1t32SkFz0ghEnGMCqY71U2oYs4qWU7y0x","156065":"18fG1NGPOfErk4_XUJ850ZMqgHDSJY1ce","156066":"1uGmdl6ivrwu3MWxDr489z5xfITrwEr7b","158820":"1BX_sPv8qPQvfkSxYsJXsjoBTcCnKu5Zb","158821":"1jhIySy518hl3UEzJcR04yUuWRCZszaM9","158822":"1YpwbGbbGSr1CSkFgd2ylW6TipHAf4wvF","158823":"1NVhN_jr9PP4CogzrS5kOlLVqvGUvBUtt","161246":"1VthH7ksCS_VHLvTwsujSjFuqYkx9ov47","161247":"1trw0seNYUKJ-RcxLFf5yd46wBfmYA-RW","161248":"1KS3OAWXNptU3lmAk-Z0fTHt4vTYvJGgK","161249":"1Z7oM3UC7n7Q9nvacf-s-dn0PEjWofECe","163752":"1Inp7EbUQpUL1xWlHX-PlJGQlGfkD78O5","163753":"1aHJ0ZUmyIJWnURVoDX7VosuiavarKYKq","163754":"1RhLCKORX2gBaeKhgmFRDwW24qhCf_5bC","163863":"1bGw_A-HjNZ_3MdNsWrBUVYPll_QV3UaD","1696216":"1275NMum-mmR9Ix2GQOIJEC3Scu0LLNXe","1696218":"10DuLmifqTXnrn6kWiCysD3419opxgoqx","1696219":"1dbiH0kGFEXueg-nKnu9iDt7Kpnh6zBv8","1696220":"1SLzUMyJ_-REsuhRtVnVg7ef3qf8ugBI3","1703092":"1uPeXrwmgcrR-0FKDOQdfVJL34IM410U8","1703303":"119l1LDwVdlW0cVpSNex-IDi0oWAjP4GR","1714876":"1NpeZJk41WSVUqVcjOcCDDU21mQj7-g8J","1715032":"1UjX_UN1hFwQ_1Se_amAgV_vQVxmKmSxQ","1715033":"1vujCoLYXBuXgYuj7sSPvtUGVnFhy1lN0","1715034":"1vVh40ST0szDV6Zd6gZnR2MnI-qjkcM_S","1715035":"1tLwfEGIPZzq23Q66GxJBHvugYtIyCm2J","1715036":"1bXJvRRxmaidseqoABreLlt_uBZN4aChg","1715037":"1-6YmEd45xp8g_dOOJk1NIKYYK3YBqKhr","1715039":"1ct1TESbh2xX3r0DCgpfRDkqLN7jpwQKh","1715040":"1ipwOVM4h0E2Gs_IXNWc0-Z1khBILPVo8","1715041":"1KriwY_FySXElDBAb0WskO4S2SqRTnLOn","3131415":"1enUA3oTkor_97hpMKJt-8c7QAmjlLnOL","3131416":"1htmJI0Ep-8OQvLCzuAM_iEDm78Pw1yCR","3131417":"1rjDzpD470SW2dn2NFj6AoClgc9-5vAcH","3131418":"1UZqbiOeinx4vTheOQg9mwVlfLdUKLkvn","3131433":"15F7YGGET_u_i0pLdaVdbD328K2woJ4fI","3131434":"12iqczzD4cqDi8v1dh4daMuFKJrn_Mztz","3131435":"1KUVSJAINDhTKncJLtePdLbamsvrwluMA","3131436":"1_2Y0qzZ7cMyjaykHBJRyA_8K0iYxBDP3","3131448":"1sZOj-mfZjJTKa4Hx0IVC_1FgVGJe0oxj","3131449":"13KmdcxuHNgfFDc2WdMAxF63piACIAblh","3131450":"1GCzfmlDgmYso5fHjqigt_MKZQ6eHIXD6","3131451":"1119T44eakPbP1jMKzgbdguZMvyizVz31","3131555":"1wOXacXFu-oEkujJpkC_q0o0J-bjXOW1n","3131556":"1JjiEvjC3SOW-Jd7IeWViPJkluLvE_MEP","3131557":"1TIwFnWEx7QQfIeMvutxf7voOGje1G4n0","3131558":"1Af9dEha7E_HGor7tmkLho9HUzkhJxlnV","3131568":"1MqjdFTf50va6CPOqr5SLLGd5M0GGB8mQ","3131569":"18PNWfmB3IYIiucGpFg9UJSxIchmTX5wx","3131570":"1uZ1WPnPUE65UIcYtaH8_BejdWMI7Uae0","3131571":"18oRYleFacgiOkGtymjLj5nVG5hqD3QKY","3131576":"1IcXzPxyEacOiQwBG8ozb0OhkVidMeiMY","3131577":"1nP6ah8GHIppfwCTg09TjQ-ZbdBHZWiM2","3131578":"14menaBts8a1ZEz11uOKCSHY81iEw9rb1","3131579":"1XKXDwkOZYAr3Y__jDlcPFqjUpuJCCUTg","3131583":"1WcK2KRDiWivEfROdoQ9hL2Fz83NKQ9Ee","3131584":"1ppNXDeHpnv6UXk0h7rDsPa6tNYKxL13R","3131585":"10oKZiNHW1a7eISMIiiWhDK1wQ9Ejpe5C","3131586":"1jxMPQZd-xmC66w4VncKTFkS3Ioktihr0","3131587":"1UhAg3clTSI_EuI1QwQuH8KH9is0yBkKM","3131588":"1KSseB9dwHj2nflx2410Xt74TXXUlrjds","3131589":"1ww_xRhLhHnz-XlbFsonOgwKuLE1p1y1Y","3131590":"1PMXlMNT8ms8Ja83u7anB8QPxfSvjH6iE","3164532":"1fOaOOS4JoilkcBqmjSSv7fL7QkDD0udB","3164533":"1rxAKYRCltXIiG5EHkG-Fi42Ye3VZEHFa","3164534":"1noqPI2ThvhwgApU3sSa6JXIBH-YpcUxQ","3164535":"1NYOyL3MR85HWrBq9OGyUz0meETwHjG2Q","3164538":"1I3uCFF9ht2oQgIyFk0OhQUfWgaQqYC-b","3164539":"1fqwdDgsfzVklydN7DvLXIMygRb2ydTTw","3164540":"1Gwx-6jH0dMdLDxeTOgZUBwMzHutSBtYj","3164541":"1etAYyzsUxryuNYBnOSZout0vE8PgPHg4","3164542":"17HjFLMRhFotzhKGujWONOZ0SwTD39WeR","3164543":"10vtJ0cuCA1KN0ga5SSxh7-XMXHy0SVrU","3164544":"1ZYAiAny40VqaaKURMPleQ7ZGxehSQPn9","3164545":"1UjN2UbiimZlAoBUH03PpveEjxHBjEZGg","3164546":"1w_j1WZJpoeCJILi-Tjg0KRBq9EcilXir","3164547":"10pn_Va3lt1Jto9SZgpc3K1ChtOWf6tu9","3164548":"1g0VgL1xxi2GYPSCqasEOu_cVJAuN_8Xn","3164549":"1675y7lbVTr991i7qrtlE2iNwScOOnkzo","3170388":"1OaEAUlCx2MoQNixcrPQ1CrxwiFctUNN6","3170389":"1gA4QEhvCxl_Qw3-FcWhlPwNW02xZVW-R","3170390":"1VuM00XBG9VlLnWhwNh1eXAHmI8nhEYtK","3170391":"12OVaUMWGzW-nZF6cK75rjd0vDd2Lg3X2","3170392":"1NzhJHKq8r5n9Ackh6pTfq-Ss83Pf6K85","3170393":"1l4Q0clR1QQlhEr3YZHv2qJccOmsjzIy8","3170394":"1G4rZd9G6eQLyoqKyoyqtY54rH0FWeufz","3170395":"1iLhcx3dh_4ZvzkU0QzLxeN6VxsVTN3_Q","3170396":"1QJoHIymwK_pbnMYfVEVFcW7N4ywt0sd5","3170397":"1EXXktwk3n0O0YhxBN2vkn_k-5R0yVPTw","3170398":"1R9zWU7E6OMDLC24oinNMF1heUvWmdLh4","3170402":"1OPOHmy7lw2nen2UxPCpgRT8fosUROZiC","3170403":"1p0-Hc9fDra7EL3uduCqMv0Hj0Zu3IBrX","3170404":"1n8aC7Ho6XoO-t8Q493kYp8R4uV1V22hq","3170405":"1p7Tt_0OisVZ5bISNYvxGe8Wgngz17AWm","3170406":"16w-AaGlDjoG0KNl3PEC8-hxIwW7XV-wo","3172189":"1I2P71Lt6bapjPLn9tveY1QWzV7jEKcGb","3172191":"11-c9dqT0amUvoRoPM7WiXrI4xVLJBURB","3172192":"1t3RUN43n1vylldvU5zDRl04oWGFZKLfe","3172193":"1s-SL4L5JDrrR2l1WuYu21lUY7ZnnixHD","3172194":"1HGNPISQxfQ4cTDrGhduuIuk1oVKY-bhA","3172195":"1amk5YeL0PsbdkGdpnmhQAHlFWR2LE_ET","3172196":"1rXmhbFTUnO0VUSNkHgcni0_MG7avl4CZ","3172197":"189QkLyfwSMPeRoURyyJBiUBRitV1nD_g","3172198":"1kMBiub19s6vhzLsX4Sm9DQbAr9ttkcmM","3172199":"1ZJC1ks_PQ0GEAopJ8sEDT2ObIUPiIGea","3172200":"1U55aQx60XYMb2xF143dQkfP-r6iwwvVS","3172201":"1rZ5GliOIaCkeVbaZ0ZBVjh74ljEOxtUG","3172202":"11BVzEm4jbO4rmxyLMOwMps0r2cj2J7__","3172203":"1M7kDYTgw0gG3GLZczTJ5pJNexpVHIblt","3172204":"10hl7QFOCw-AcMwFTrbJ4l_UcfopRcu2N","3172205":"1LoGcp4l58U2jmSxpnBcoHEVkr0FiFArG","3172208":"1qcYGWOaFd4oo6dCspDsqEM6Hpl7sCfNX","3172210":"1979qVi1WM92aEbahJke3_Yx7jjqZ01Sj","3172211":"1JvMN45TAF0CbvM3B6-zgUA-IMcnCoDhS","3172212":"1WTv_-bgVnq5BK0F3IvhR538puWj_zI6j","3172213":"1jov44T5fl_SwiJbmytqfkaeRvgOdIwR3","3172214":"1v4q0rr9Gel29qsZBbXmoZxhSi7c_wKTH","3172215":"1B0oYYGW4ciz-vBN99aFSD6xBJDUWGAhZ","3172216":"1SglWS6xPkVo0CJMrPNDNP_ljd1EnZuhe","3172217":"162lcf6JHvSSLCFdk1FAyX6vrG2wGnnHe","3172218":"1A8qNFzH5YAxChEtcvYotEvgaDo5O_H4q","3172219":"1yA_LPFO0jJ8JkehrzUHAAkgdW8lkUXua","3172220":"1Mo8rC2mpM8GACYAzo9qdH9-0D8Dcp9jq","3172221":"1rl7mEtB-h90i77_EF_cIQUEqozdZg324","3172222":"1DpBqQQLUMWismyuKtoGQG3ZrxojASxzC","3172223":"1Z_qVgaCWNlY0i8eAs8SOjbdZfEPbG5AO","3172224":"1XTOfTXUhfdGAoKwEGc94426HPJimya5Y","3172225":"1oFuWOSX7DwL-as5zAsfsRa4SmUni4M3n","3172226":"1C_61f_IEJECG6wJ5SIQIfCZj3KG6lUMi","3172227":"13w0_l4I_LWiFHo9JOCtx0cI2O8RcX6JY","3172228":"1BY0rIgIXtqpoOggw7uiLejBBGrSD5H7x","3172229":"1301xqGgPNippQ0g_MyvzxQx2ec_5yB0V","3172230":"1EHKO5asKLJOHGyZlL1m0nP2bJXjRJbf1","3172231":"1VpZ4DHS9QwqyzylUaA1u8BEUvazRdvrj","3172232":"1nyJQDleheluJcZ2rJhXbkHTD73agnM-Y","3172233":"1xXdQioEx5w9qzSQnGimUAP_KkTbhiCVm","3172234":"1s4OxN-B9bCnPPCtmmhOVbcQXbHKTAQkg","3172235":"1GfOkU1oGsPcTwUHKJ-yknUpmjkFC8OJl","3172236":"1gsnCpbsHeXf3m2CQHMBjFI2_mQKSneIm","3172237":"1KPBety55S_qP7uurA1awXfZ3HSnd6ECJ","3172238":"1dZYh1QFsdLTH6UPb0F54ON2oBsVbP2fs","3172239":"1R2tUmaIO-jyK5K9p4nQlNM0D_i30fpWP","3172240":"11ABkbIccEYa6n74VHwLvUUK_DtK92w7J","3172243":"1hx4hHJxszTyJ0nn-thkjUVGYgAvmpdbO","3172244":"1QGjxyGuQkjQb_CqIHN6M1Vy-gchAutxc","3172245":"1tISsv3YFMNggQJbsucpLBoTWNkwNFSBJ","3172246":"1wPIBaQ1m6S7EjzcjzNWUjMjhKaW8kt7m","3172247":"1Yw8XRZd9r4QpuqzbR76XWRbplp_8gr2c","3172250":"1Vin6rZoGbs1dcZtHP7ufbrU8DILWhuR8","3172251":"1_A2FtxzJfG-bYv6sNjrPBB4XEzYvKo-f","3172253":"1GCojrbMLBdymt6jEbz56Zm0by4iRWFSC","3172254":"1KEkfI5KnBt4YRQ7zNHFUmVSRxtlvzn82","3172255":"1zRAeRwlMdYbVvecCI3trOiGkceZ-uHC7","3172256":"1gybdjext_znhybXCdLMIqsyiTonphpHA","3172257":"1XeI8Lr86Oz3om18wBSeHuEHgK-Pe0KjC","3172258":"1YZ5k3e9GUlCLi2LM39-3h1bkkGIUM6DR","3172259":"1T_qRS8b7yzLS6Ten6I8Ia9glokZxOYLn","3172260":"1gb4hd1gEpnniCs6DwBfwV3hWMgyp3qec","3172261":"1RgH02lCTaQcoCgeVP-5QawGQVOaeqnUy","3172262":"158jwLx-Px2jyPL2anlS4BIqjNYtyEQec","3172263":"1bHIt62tPvlwVdOVmlXwyfZatDOAdlqOa","3172264":"1pRWPDWwYzaeDN-kutaJU4aT-ZOMAhIEz","3172265":"1UT2Ouuawrt9OGXr9x1-UknqP9cOY2TNB","3172266":"1jJawhf4iz5feuFpiqXyMjL8B42FXt-Zz","3172267":"1wOhfSadgsklbQHau_nquwCxYUZNpgm6R","3172268":"1zNhDyVdfYjKdGC5SVaHsdKpe9WLNCUkv","3172269":"1I7-LQ_pIBnQBe_D-GwQUPMa8qG22ZKNU","3172270":"1AKUB7MqD9qw7k9g1zHzbQ1yaIMWWai8C","3172271":"1cbiI8dpFH1yS9RICZsjwWg_pHrc36zwu","3172272":"1MRt2qtOi51Lna5TTYv6irR0voLk-lL6W","3172273":"1tAYLPeDPTYo-Yr6rT3cQD2ONYwGnjVQd","3172274":"16qXj5Jv4eponYkjFBEnXENykHuAOzj00","3172275":"1qY1V-We0qKsthKNlWhuuQ0TMbj2hCsJK","3172276":"1cY8ZepbIJXdNcR5vlBRP3l0Y7YWlyVb3","3172277":"1qxI0d3XGcf3sWMTWwiMRmRAdrXN5V_Z3","3172278":"1Am9WC5gm-QfuL41GxjBXIul_jwFdM4Kg","3172279":"1nj4RXEqtWy3cSw1zu2uOByZ7axrsZV7R","3172280":"1ZqTwCPEccmLVBK00nbOn-XcdmE3MGO7I","3172281":"1odfN1rHYvcbP0-xdit32ExDIwCYWLOGE","3172282":"13L_9AoeJxvzHclPsIwU0vD-vpPDyne0q","3172283":"1ZysA5m0tddXboJDF-xeOzpNmagj_LVfb","3172284":"191NhdVO5bq8oszLpEeOL-eFQoaGkWcoV","3172285":"1s6jYXQDb7wCWsfeZsnTkL85_v7cv84D5","3172286":"1Dh_YnJdaD8abPJaEeP7-AZbPH9GatnO5","3172287":"1er_IJcZ9lahkA_99edtGXVTI6tTqpJac","3172288":"1rth_hH6WC7uabpS8hJ7WEt7lKt4JKyLC","3172289":"1BASf9RGQVxlhiZfXcZd2ZJSb-ay-S3Ww","3172290":"10SlTS4rUZmvJ7ewGmwlBphhLBaAQp5y0","3172291":"1sJudPCCAr6rgmVvxsXI22AgkSRAMaTmC","3172292":"1DYDqdIjED0-kjVC-SrXIZi1aRhBQm8PH","3172293":"11v_WJee5X2MFt3aQNGz9OVhHuLhjiakE","3172294":"189qDHMJzsIzUy1lg1wMY5BwE4CFyW70j","3172295":"12dj690boNnSpSR4cqOnj5UGZlsLspKky","3172296":"1TAslDfUjiG2FObFaVDj0mCtbaP4Y2M08","3172297":"1uvgJpnkTf96y7Bg4YnMFZUmJaqQ_83V5","3172298":"1KdIGWJMGjyBBA-hsTcIE9K-9zqbJNV53","3172299":"1z9q7ZVhLJUPXm7CdOpGoimkV3PUK5ogD","3172300":"19OXH7PYO82egCQMkxsxXCQeeZ1kavQB6","3172301":"1TmrBdBTAjGCOyfX017ZKcAvTdBaqFF6z","3172302":"150YGKDMSP9x88IQuzpPZm1PG4dJzQsy6","3172303":"1H3WdQZvepoom_P9GG9yM_XrvC6skG3Zf","3172304":"10yMBQjMF_7uZO0ud2Ju4nrpOCnhjD3mZ","3172305":"1RcWMF3-u96QziqxKbt-e8lcopSANhLQH","3172306":"1KckLgL3SNv3a4__ZRui1d8-sLL4sLljB","3172307":"17nbbCosbycd6BsmqWTZg-uQkbS3nR0QC","3172308":"1oMuiO3o-8LNpfTL_XPNJmuxxlTAPVS_z","3172309":"1ri2AWhh2Vxx4IBPWDmkK0z2PusZNt9Ik","3178700":"1bc1QavnklqfC0JeCJjSDv88OTvet5BgX","3178702":"1ObWZiaspSTxcxq32NfPwf4O2-eX7Bhw8","3178703":"1iLSLOO-oRzin932NE2fuT7Ym7nTXtI2d","3178704":"1XeJxSItRRJViXbS0ugpUyOIBtSb_evQQ","3178707":"1nQO1hqgJgo4XZwIBr4CX6RaxsByXPVUB","3178708":"10wCRlLduNaANYEbQYoUngnE34iHubg76","3178709":"1NkICBvpNeOv__0MINprnrHjSfx3zS_2n","3178710":"1ncVNW4_9jAHLJF_CuhgCPkPB8EqsLzfX","3178711":"1yvKUFDk1KgUlhuYEIA_-Tfz9M5gvXntt","3178715":"1MaG8sNCC249vhRGPXLyR0j4D6lp7BFBW","3178716":"1S0Su9mue08R2vcj4jt-Uk4WbS3x6N98y","3178717":"1HPuKooGk0IgXn-ITgtzvW0QO-dLXb-LL","3178718":"1r0ywCyA0RfXOJS4hNp0uihvsm0IIzXGJ","3178719":"1vlPZy8N-c6KZ46P2bn4MKg2k3ypjvBN1","3178721":"15SEYNJVSyf2yMlQ0uGdPuXJH7MM481a5","3178722":"1IWtgM7DUHqOzx_jmepZ6pPiwKBb4P0h9","3255488":"1JniTEppOT-F4eXGHZNqU8skMI5ryL38X","3255489":"1p4rkEaJ3rXXMboL8qtMmX3HWJNtEpGgm","3255490":"1k0mNggjnFItt-mx14NhgLH9JgbBrRlaF","3255491":"1fpt2p9dCituyn8ATzPRCPpSrYYMtQMTY","3255492":"12X2t3W9C2iqlv2lFuQFM0UbCKFfWNTox","3255493":"1A8fbZo58NSPr4Z8zESe0r4ecQXi-CFa8","3255494":"1KbCXebZ74oCIm9sQdZiIZOo1BasXKDq6","3255495":"15clMDX8YNupp3_aEhWBs5wVlWDOQ6Mxd","3255496":"1N63OjK07GewqhzYBJzqrpHScOe-BEyVm","3255497":"1r12xPST-CYBtJ0jM-tiZeaK9byBAXKk0","3255498":"1RIpJrvuU6EZgQ0dZWWFXipRjIjlmW8ZS","3255499":"1tSrAnh0BfnA20nqM2yMoyioUSHIrt8AD","3255500":"18kbxNnR1kwPikxXmIrGv0GKBLX1jSmIm","3255501":"1eTeHalPspUenh1F_bOw96HSAzQUbR37g","3255502":"1XsCVDax7RmlR59N-U7sxzTIdmre4C8vj","3255503":"1LXSwz0srrR44pDLS2CozxcsWRYNyQbuz","3255504":"1AvGnf8FGna0vx-BVsl4Hzu9cisE_iLoI","3255505":"1HJaq12EZ_e1yAIW1fyaHWlj3buinh-eS","3255506":"1dUsEhj5iRXp-2Hpe8T2ecrdcf0Jym9a8","3255507":"1s6h5MYdpA3lGVnBnH0yrgBP_0pLHuI3l","3255508":"1738Im9r3FWxNuezFVatiHVMJrcv88TsV","3255509":"1guB3y-kIVtY2yvHbF8ArZLwM4sFIn14n","3255510":"111llvndRdGfbGysg-oBn8hxC43kZNhds","3255511":"1__IvQifxwicnRJyG9cffK32qLC65LdQX","3255512":"1FsbPvsD5d-MpqVyj9jt89mfrvGoDc9Zu","3255513":"1Y-PyiWCCQmsb5-y5VxwHcpCqT0nn2fkp","3255514":"1pjZKDI0AXHCrICJLRRnMLm4WRrdqr5rx","3255515":"1iLq7QrnDipACREh5uk5qAsZfnD-Tf-8r","3255516":"1T2QYSH8bmVZcPbzbMNAq-ON0zZo1l1Mq","3255517":"1EvuQO0OPwickPs4N9r5sezjTs08LdNSA","3255518":"1Ja-J1Ou2Sypt9wzFqiva3Yic-ZBlTeAm","3255519":"1XknWb7Y5Soyi2uhXFJ_Ua9rWxBvrdnm1","3255520":"1Z2ikG4VD7ml9o2B0RpFax4mSx-ydPKAU","3255521":"1Vhsihjp9Avwx-HjBgucyXOoOTEu11RbX","3255523":"1PXhYZb5Cl5svrke_2bqMvCw9AodlWb7p","3255525":"1CVrv-1ILotCCStawLounXpYZ1C4UVCTf","3255527":"1r71bgpA8-GHmbDzRdsF6gR_-fXDIGnAn","3255528":"1VAiZeFLtOVxh3YSBf_68DiKnUmX6fLj9","3255529":"1XAN2odboTrkJzQNAs37GolW2f_7XE4Ad","3255530":"1q6n-kKtqB4JT_tMlee2DO3mxuqhVzwul","3255531":"1bNki6YYZ1DOmxSohRMUm4TyWV5RsK_kz","3255532":"1Csby4qpxVgJHNRg-A2zsJ0wKeL5QdWiX","3255533":"1KvY-S3f1CkDMujPPGU_XKs-A0-_obGPe","3255534":"1dXLD5E_cQV9_da5er6sJBg5OTmOXOxFT","3255535":"1HW0VnoI24TlSoTbpiLV_Gj77rjGubYVU","3255536":"1zegrxj65G4G6K8MALndc5lqyFbHyYMAw","3255537":"11srTEqml4NWX5fi6gdrcrlSZkumFQgZr","3255538":"15yN5wwRr29uzVZyFLGi-Wnk52IGbobHK","3255539":"1-kpPz4YMgbpXsEP9s2Ew6KUjDzRzaQts","3255540":"14SsoeQ7M5iqRgyxyWI5MH9Yd76b2N_KT","3255541":"1MYaDT13XomRUqL1cYDSilVVyBj_88MEc","3255542":"1_mMzak-TDQOhvHwGXQZZViJyQx1_vSB2","3255543":"1jOGb9PoLC73urI8vsPaOYg5J_tjT767X","3255544":"1lkkEyLJL052AZl0dX_93j_MmJCB8iw8P","3255545":"1c7Weeqj8spAdhYJ2A_W6-6mipyHuSgA8","3255546":"11SoOKREeue5RB8EVby_h9viIWV0-18QR","3255547":"1ktKBBwaf_x2DXbxZ2QIkSr_fzA1W-Nz8","3255548":"1oU1_85ol674cN4QaLBfG8JZD7-cLUx-3","3255549":"1xbRsM7dOMrANJzrNIiGGXfPHhEssc3et","3255550":"1Va5go7RtzAtCL5S7wSUJePRyZQqLJhye","3255551":"1F1b1qjlmv5iLQqo8bR0QkApE2b_y5UcF","3255552":"1uK0EGlVFbXcZmmZA-cXe1Nujl92btp4k","3255553":"1vqoGyeBO9Q48ZS_aVzWuZuqa9WCfhn8R","3255554":"1YOv9SowuSmJHlDH-a4c86vGO3cWgdkLG","3255555":"19zc_nvtCNA5QGKJlSyRgnaKyzrnkqEKW","3255556":"1T2t-Be3Yu1eNbtq0oUc5oukdMpuSZCAq","3255557":"1tsCTG7xhVElutdYki5uLzqeM0WzJc-hw","3255558":"1T5ZO_ShSbZoph_5UMIXfqpgb45V7-rq_","3255559":"1ILrbbhuy6lvE0PsyXysv_dFyW50ofH0L","3255560":"1JDC45ssrDXkTey-fukfVKg2RU0EsyDbu","3255561":"1bWjG2TCmBojIU1dihvaw87uxuN7fmfLD","3255562":"1D7toB-9ZFxhNwPZmiAZRiAPuwy60u6M6","3255563":"1euFrSNjw1FfvS_9lEetXV_s8J2UEUsxS","3255564":"12P8_GaVPgwUk5n4NfR-Nb8lEfpMpWPHG","3255565":"1D1frVQQkTwi36hQh2kKBNKM0wgK8Li4J","3255566":"1g2-SlMyMvakmj7g0c0xypBQmAMV93uqp","3255567":"1Q-tFblPmoItEflmBZ9ELhXY4P3TvW0uw","3255568":"1fCgDmnJoHpkoVl0YCOeSWyVoCLOch8WH","3255569":"1XZeP_Z6qRAZSZ7xjhNYgji9Hx-VdYC9_","3255570":"1OoK_9ByVaPHIzncBnBs-ElJeFrt5MFqe","3255571":"1Df53NznBgVNfLbE-0vnWbIG5xwO-hnoh","3255575":"1k4S-TyvnnbYMNj3dHu4pRh56cJtZNEt_","3255576":"1LAeQdgop_IZeVg4in4WxS7YEpdXeHx73","3255577":"1SS37wz7Yg0Igjj9OBMAVxANeCiIiTArD","3255578":"1BaPgZLb72u-hLnpSc_bGmKjF7strwEaO","3255579":"1rRAOyGkDS4gxGagHvhuHoYHnOT9KsjzH","3255580":"12sp9Gwv8PRO_Ag_MBqqoBG3NP8WG0htW","3255585":"1LVAe3FOtN92ggys6ddPioasciyAhW0Dh","3255586":"1QdVrf6npzZSD5yZuWojdteBe2607FBSM","3255693":"1tLxuRRAu0QGK_Z9ors0Doj8Y_G9Mt8Yg","3255694":"19xP_gZh37W5JfTKftDtfbJyNPlC6j_Yy","3255695":"1a0rsJNA3-waWEY_S03ZGMKIHyLF84rok","3255696":"1S4nWS_FEizd5CnHKvxbudhLAz13jqzJ8","3255697":"1gnHOqTtqpB4rg89NmlVJoGB6LBD8-6t5","3255698":"15gLIgrOyVIbgoYxxlEk589QT3FqUL_l7","3255699":"1eYD5RNErNN1MUxb9YKyNFwYCc0WdVtQQ","3274322":"1O6c4lwys3sxjF2VolyNnyHkuq5yLHVM7"};
  const skills=['listening','writing','speaking'];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const get=id=>{try{return JSON.parse(localStorage.getItem('mf.practice.'+id))||{}}catch{return {}}};
  let backupUrl;
  const voiceClips=new Map();
  function clipStorage(key,action="get",blob){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open("mf-voice",1);
      req.onupgradeneeded=()=>req.result.createObjectStore("clips");
      req.onerror=req.onblocked=()=>reject(Error("Audio storage unavailable"));
      req.onsuccess=()=>{
        const db=req.result,tx=db.transaction("clips",action==="get"?"readonly":"readwrite"),store=tx.objectStore("clips");
        const op=action==="put"?store.put(blob,key):store[action](key);
        tx.oncomplete=()=>{db.close();resolve(op.result)};
        tx.onabort=()=>{db.close();reject(tx.error)};
      };
    });
  }
  function release(){
    if(backupUrl){URL.revokeObjectURL(backupUrl);backupUrl=null}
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
  const byDrive=new Map(Object.entries(driveRecordings).map(([key,id])=>[id,key]));
  const sizes={"11884":9621674,"11885":9593417,"11886":9362703,"11887":9126347,"11904":9917544,"11905":10773942,"11906":8686863,"11907":8611048,"11941":11745698,"11942":10164558,"11943":9562697,"11944":10782137,"11972":10767673,"11973":10392764,"11974":9390915,"11975":9429830,"12001":8168200,"12002":7879390,"12003":6398561,"12004":8222555,"12032":7155903,"12033":7317235,"12034":6902619,"12035":7387055,"12064":6369721,"12065":8200801,"12066":6842015,"12067":6720827,"12097":8030273,"12098":6992899,"12099":5805894,"12100":7177240,"12127":12678533,"12128":9558228,"12129":9802107,"12130":10332139,"12155":12413307,"12156":10340647,"12157":11268517,"12158":11854347,"12183":11786368,"12184":12234629,"12185":10449735,"12186":11423640,"12211":11386381,"12212":11165699,"12213":8868595,"12214":10356590,"12237":5030345,"12238":5120802,"12239":4868211,"12240":4606153,"12410":6521790,"12411":5142399,"12412":5279180,"12413":5728258,"12447":4789022,"12448":4776502,"12449":4570861,"12450":5817150,"12488":5733969,"12489":5403441,"12490":4945835,"12491":5071897,"12555":3951446,"12556":3492815,"12557":3277773,"12558":6647427,"12612":3741650,"12613":3589443,"12614":7500005,"12709":3955205,"12710":3090103,"12711":3220940,"12712":8080085,"12743":4522548,"12744":3751801,"12745":7560717,"12746":3503663,"13180":16161425,"13181":12844805,"13182":13340795,"13183":13505290,"13208":16822745,"13209":13319085,"13210":14837950,"13211":12721225,"13237":16464530,"13238":13149580,"13239":13056060,"13240":15776490,"13316":17707010,"13318":13052720,"13319":12309570,"13320":13626365,"13442":7274565,"13443":7091919,"13444":6599859,"13445":3892200,"13587":6934293,"13588":6424302,"13589":7105263,"13590":7575639,"13667":7771212,"13668":7227444,"13669":7189497,"13670":6629883,"13840":8235333,"13841":6570669,"13842":7544781,"13843":6115722,"14070":8441835,"14071":6414733,"14072":6369593,"14074":4902427,"14321":6815556,"14322":6848575,"14323":6995696,"14324":7501009,"14611":7355559,"14612":5684140,"14613":7478857,"14614":7529430,"14642":7959092,"14643":6689750,"14644":6978142,"14645":7086393,"26092":8185796,"26096":8037068,"26097":8703740,"26098":11037716,"26099":10000988,"26100":8285780,"26101":8484836,"26102":10581188,"26103":8379668,"26104":8403716,"26105":8129708,"26106":9207404,"26107":6875467,"26108":6099787,"26109":6702667,"26110":7485643,"156063":7563057,"156064":6996304,"156065":6724631,"156066":6637277,"158820":7711015,"158821":6147011,"158822":6573330,"158823":6832046,"161246":6339690,"161247":6567478,"161248":6755142,"161249":5949735,"163752":6483050,"163753":8303263,"163754":6870917,"163863":6226424,"1696216":2005516,"1696218":2058388,"1696219":1916281,"1696220":1890472,"1703092":1690190,"1703303":1759258,"1714876":1941327,"1715032":2186283,"1715033":3011504,"1715034":2592797,"1715035":2320838,"1715036":2825934,"1715037":2275310,"1715039":2527884,"1715040":2410115,"1715041":2420414,"3131415":7113694,"3131416":7104520,"3131417":6646654,"3131418":7771303,"3131433":7399397,"3131434":6639565,"3131435":7712923,"3131436":7020761,"3131448":7773351,"3131449":6963954,"3131450":7245429,"3131451":6639206,"3131555":6627530,"3131556":8342176,"3131557":9246649,"3131558":5658005,"3131568":6481163,"3131569":6933191,"3131570":7886395,"3131571":6028301,"3131576":7552795,"3131577":6802195,"3131578":8174542,"3131579":7390223,"3131583":6690022,"3131584":6558725,"3131585":7983556,"3131586":6789326,"3131587":7537366,"3131588":7011946,"3131589":7369373,"3131590":7199237,"3164532":7942446,"3164533":9249534,"3164534":6808662,"3164535":9192114,"3164538":8872717,"3164539":7535353,"3164540":8427973,"3164541":7567195,"3164542":12328879,"3164543":7248253,"3164544":7234681,"3164545":8235355,"3164546":8735953,"3164547":8175847,"3164548":7616263,"3164549":7000303,"3170388":6799686,"3170389":6679695,"3170390":6520888,"3170391":6207430,"3170392":7664873,"3170393":7105203,"3170394":7951989,"3170395":5784887,"3170396":7271574,"3170397":6528394,"3170398":6343285,"3170402":5507364,"3170403":7504371,"3170404":6329064,"3170405":6297719,"3170406":5425865,"3172189":8839296,"3172191":7055360,"3172192":6848512,"3172193":5036032,"3172194":6635520,"3172195":6514688,"3172196":7278720,"3172197":6467712,"3172198":7297152,"3172199":5543936,"3172200":4937728,"3172201":6133760,"3172202":6744064,"3172203":6338560,"3172204":6135808,"3172205":6201344,"3172208":1806272,"3172210":1383680,"3172211":1402400,"3172212":1188896,"3172213":1668416,"3172214":1684448,"3172215":1517792,"3172216":1368032,"3172217":1663136,"3172218":1871744,"3172219":1403168,"3172220":1657856,"3172221":1416608,"3172222":1498688,"3172223":1520576,"3172224":1586336,"3172225":2078396,"3172226":1231315,"3172227":1623564,"3172228":1671654,"3172229":2005934,"3172230":1745956,"3172231":1599272,"3172232":1986482,"3172233":1996579,"3172234":2114510,"3172235":1670646,"3172236":1814166,"3172237":1905717,"3172238":1333830,"3172239":1758705,"3172240":1506340,"3172243":5790190,"3172244":5771395,"3172245":7343340,"3172246":5359705,"3172247":8043839,"3172250":5691983,"3172251":6508675,"3172253":5773903,"3172254":7009808,"3172255":7843624,"3172256":4838497,"3172257":5586226,"3172258":6980956,"3172259":5681103,"3172260":6486928,"3172261":5989399,"3172262":3436985,"3172263":3504068,"3172264":2492816,"3172265":2553420,"3172266":3195405,"3172267":3261652,"3172268":2444959,"3172269":2676300,"3172270":3685044,"3172271":3090288,"3172272":3131457,"3172273":2471709,"3172274":3340855,"3172275":3688179,"3172276":2551121,"3172277":3669998,"3172278":2004681,"3172279":1769448,"3172280":1787473,"3172281":1534346,"3172282":2002200,"3172283":1981302,"3172284":1614673,"3172285":1533824,"3172286":2111653,"3172287":1665481,"3172288":1471000,"3172289":1609448,"3172290":2573628,"3172291":2040338,"3172292":1473742,"3172293":1801579,"3172294":958216,"3172295":720084,"3172296":905657,"3172297":790196,"3172298":962604,"3172299":858428,"3172300":653210,"3172301":814020,"3172302":956022,"3172303":756760,"3172304":763760,"3172305":496789,"3172306":980577,"3172307":905031,"3172308":766164,"3172309":525106,"3178700":11271403,"3178702":11691452,"3178703":9928500,"3178704":10838815,"3178707":10210622,"3178708":14508915,"3178709":9954204,"3178710":10467041,"3178711":10404346,"3178715":12030626,"3178716":11345381,"3178717":9526005,"3178718":12356634,"3178719":14134633,"3178721":10550424,"3178722":11273911,"3255488":12431996,"3255489":5674413,"3255490":4126546,"3255491":5827814,"3255492":14836328,"3255493":16183088,"3255494":14584724,"3255495":19461248,"3255496":13912388,"3255497":11197988,"3255498":13493744,"3255499":11019464,"3255500":12314024,"3255501":14553404,"3255502":12477932,"3255503":15280028,"3255504":12604256,"3255505":13492700,"3255506":21968936,"3255507":14790392,"3255508":13346540,"3255509":17365940,"3255510":20779820,"3255511":13308956,"3255512":10805333,"3255513":8634840,"3255514":14845724,"3255515":11341016,"3255516":11852576,"3255517":16461366,"3255518":18189656,"3255519":16529696,"3255520":15130736,"3255521":15262280,"3255523":14734016,"3255525":12478976,"3255527":16761464,"3255528":16273916,"3255529":10848248,"3255530":19567736,"3255531":16617392,"3255532":13738040,"3255533":15267500,"3255534":21542984,"3255535":14399936,"3255536":13152356,"3255537":24519619,"3255538":12817807,"3255539":14954622,"3255540":15338100,"3255541":12598378,"3255542":13979733,"3255543":13355929,"3255544":13586852,"3255545":12898264,"3255546":10823096,"3255547":17195929,"3255548":16185512,"3255549":17227275,"3255550":18358900,"3255551":18307701,"3255552":16112369,"3255553":20364060,"3255554":18726705,"3255555":18767455,"3255556":17225186,"3255557":15199129,"3255558":21432990,"3255559":21349398,"3255560":16442557,"3255561":19168696,"3255562":17579406,"3255563":13891961,"3255564":13866884,"3255565":11656925,"3255566":15812484,"3255567":13669398,"3255568":15364223,"3255569":15513643,"3255570":14590998,"3255571":10035243,"3255575":17866753,"3255576":14587864,"3255577":12670476,"3255578":17258623,"3255579":21210427,"3255580":12867961,"3255585":16445692,"3255586":15334966,"3255693":5484114,"3255694":5702732,"3255695":5651332,"3255696":8219353,"3255697":5398703,"3255698":5087801,"3255699":6225476,"3274322":4154771};
  function recordingSize(id){return sizes[byDrive.get(id)]}
  function driveId(src){
    const s=String(src||'');
    const id=s.match(/^https:\/\/drive\.usercontent\.google\.com\/download\?id=([\w-]+)/)?.[1];
    if(id&&byDrive.has(id))return id;
    const key=s.match(/^(?:https:\/\/ielts-listening-audio\.engnovatemedia\.com\/|media\/)(\d+)[.-]/)?.[1];
    return driveRecordings[key]||'';
  }
  function recording(src){
    const id=driveId(src);
    if(id)return 'https://drive.usercontent.google.com/download?id='+id+'&export=download&confirm=t';
    return /engnovate/i.test(src)?'':src;
  }
  async function fetchData(path){
    const r=await fetch('practice/'+path+'?v=camcharts2');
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
      const found=rows.filter(([id,,n,label,title])=>(!v.series||v.series===n)&&(!v.type||n.includes(v.type))&&(!v.progress||status(id)===v.progress)&&window.practice.matchesItem({title,label},v));
      const pages=Math.ceil(found.length/18);
      v.page=Math.max(0,Math.min(v.page,pages-1));
      $('#count').textContent=found.length+' '+(found.length===1?'test':'tests');
      $('.library-grid').innerHTML=found.slice(v.page*18,v.page*18+18).map(([id,,,label,title,,,])=>{
        const s=status(id),meta=window.assessmentInfo,missing=meta.missing[id],ready=!missing&&(skill!=="listening"||meta.complete.includes(+id));
        return `<article class="library-card ${ready?"isready":"isincomplete"}"><strong class="quality">${missing?"Incomplete · illustration missing":!ready?"Incomplete · no answer key":skill==="listening"?"Ready · key available":"Ready · teacher marked"}</strong><p class="note">${esc(label)}</p><h2>${esc(title)}</h2><div class="row"><a class="btnlike pri" href="#practice/${skill}/${id}">${s==='New'?'Start practice':s==='Completed'?'Review':'Continue'}</a>${s==='Completed'?'<span class="save">Completed</span>':''}</div></article>`;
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
    try{
      const recent=JSON.parse(localStorage.getItem("mf.recent")||"[]");
      localStorage.setItem("mf.recent",JSON.stringify([{skill,id,title},...recent.filter(x=>x.skill!==skill)].slice(0,3)));
    }catch{}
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
      Object.assign(state,{pos,id,skill,title,updated:Date.now()});if(edit)delete state.checkSummary;
      try{localStorage.setItem(key,JSON.stringify(state));$('.save').textContent=state.status==='Completed'?'Completed · Saved here':'Saved in this browser'}
      catch{$('.save').textContent='Storage unavailable — download your work'}
      $('#done').textContent=state.status==='Completed'?'Resume practice':'Mark complete';
    }
    root.innerHTML=shell(`<p><a href="#train/${skill}">← ${cap(skill)} library</a></p><h1>${esc(title)}</h1>
      <div class="tools"><select id="section" aria-label="Go to section">${parts.map((_,i)=>`<option value="${i}">${partName(i)}</option>`).join('')}</select>
      <button id="backPart">Previous</button><button id="forward">Next</button><span class="clock" aria-label="Elapsed time"></span><button id="startClock">Start timer</button></div>
      <section class="panel"></section><div class="tools"><button class="pri" id="done"></button><button id="export">Download answers</button><span class="save" role="status"></span></div>
      <div class="foot note"><span>Self-study · Saved on this device only</span><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">Original on Engnovate ↗</a></div>`);
    if(skill==='listening'){
      const b=document.createElement('button'),msg=document.createElement('p');
      b.textContent='Check answers';msg.className='note';msg.setAttribute('role','status');msg.textContent='Optional. Only your Listening answers are sent for checking.';
      if(window.practice.markingNote)msg.textContent+=" "+window.practice.markingNote({listening:id});
      $('#export').after(b);$('.foot').before(msg);
      window.practice.cooldown?.(b,0);
      b.onclick=async()=>{
        const before=msg.textContent;
        let n=0;const given={};b.disabled=true;msg.textContent='Checking…';
        try{
          parts.forEach(([html],i)=>{
            const temp=document.createElement('template');temp.innerHTML=html;const seen=new Set();
            for(const el of temp.content.querySelectorAll('input,select')){
              if(!el.name||seen.has(el.name))continue;seen.add(el.name);
              const value=answers[i]?.[el.name];given[n+1]=Array.isArray(value)?value.join(''):value||'';n+=Number(el.dataset.limit)||1;
            }
          });
          const reply=await window.practice.checkListening(id,given);
          const result=reply.scores?.[0];
          msg.textContent=result?result.correct+' of '+result.marked+' checked answers correct · '+result.pending+' for separate review':'Checking unavailable · '+(reply.unavailable?.listening||'active assignment or missing keys');
          if(result){state.checkSummary=msg.textContent;save()}window.practice.cooldown(b,30);
        }catch(e){
          if(e.code==="wait"){msg.textContent=before;window.practice.cooldown(b,e.retryAfter||30)}
          else{b.disabled=false;msg.textContent=before+' · Checking unavailable. Your answers are saved here.'}
        }
      };
    }
    $('#startClock').onclick=()=>{
      save();since=since?0:Date.now();$('#startClock').textContent=since?'Pause':'Start timer';clock();
    };
    timer=setInterval(()=>{if(since){clock();save()}},1000);
    const eventButton=$('#done');eventButton.onclick=async()=>{
      if(state.status!=='Completed'){
        if(recorder?.state==='recording'){alert("Stop recording first.");return}
        let total=0,filled=0;
        for(const [i,part] of parts.entries()){
          if(writing||speaking){
            total++;
            if(String(answers[i]||"").trim()||(speaking&&(voiceClips.has(id+":"+i)||await clipStorage(id+":"+i).catch(()=>null))))filled++;
          }else{
            const tpl=document.createElement("template");tpl.innerHTML=part[0];const seen=new Set();
            for(const el of tpl.content.querySelectorAll("input,select")){
              if(!el.name||seen.has(el.name))continue;seen.add(el.name);
              const limit=Number(el.dataset.choices||el.dataset.limit)||1,a=answers[i]?.[el.name];total+=limit;
              filled+=Array.isArray(a)?Math.min(a.length,limit):Number(!!String(a||"").trim());
            }
          }
        }
        if(!eventButton.isConnected)return;
        if(!filled){alert(speaking?"Add notes or record an answer first.":"Enter an answer first.");return}
        if(filled<total&&!confirm((total-filled)+" unanswered. Mark complete anyway?"))return;
      }
      if(since)$('#startClock').click();
      state.status=state.status==='Completed'?'In progress':'Completed';save();
    };
    if(speaking)$('#export').textContent='Download notes only';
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
        <div>${speaking?'<p class="note">Record and replay your response locally. Choose Save on device to keep a recording after reload. Anyone using this browser profile can replay saved recordings.</p><div id="mic" class="tools"><button id="record">Record answer</button><span id="message" role="status"></span></div><div id="replay"></div>':''}
        <label for="essay">${writing?'Your answer':'Practice notes'}</label><textarea id="essay" spellcheck="false"></textarea><p id="words" class="note"></p></div></div>`;
        const box=$('#essay');box.value=answers[i]||'';
        const count=()=>$('#words').textContent=(box.value.match(/\S+/g)||[]).length+' words'+(writing?' · Target '+(i?250:150)+'+':'');
        box.oninput=()=>{answers[i]=box.value;count();save(true)};count();
        if(speaking)microphone(serial,i);
      }else{
        const [paper,original,transcript]=part;
        const sources=[recording(original[0])].filter(Boolean);
        panel.innerHTML=`<h2>Part ${i+1}</h2><audio controls preload="none">${sources.map(src=>`<source src="${esc(src)}">`).join('')}</audio><p id="audioError" role="status"></p>
          <div class="paper">${paper}</div>${transcript?`<details><summary>Show transcript</summary>${transcript}</details>`:''}`;
        const player=$('.panel audio');
        const errorBox=$('#audioError');
        const idDrive=driveId(sources[0]);
        if(idDrive){
          const backup=document.createElement('a');
          backup.href='https://drive.google.com/file/d/'+idDrive+'/view';
          backup.target='_blank';
          backup.rel='noopener noreferrer';
          backup.textContent='Open in Google Drive ↗';
          backup.addEventListener('click',()=>player.pause());
          player.after(backup);
        }
        const fail=()=>{
          if(!idDrive){errorBox.textContent='Recording unavailable.';return}
          if(errorBox.querySelector('iframe'))return;
          player.hidden=true;
          const frame=document.createElement('iframe');
          frame.title='Google Drive audio • Part '+(i+1);
          frame.src='https://drive.google.com/file/d/'+idDrive+'/preview';
          frame.style='width:100%;height:180px;border:0';
          errorBox.replaceChildren(frame);
        };
        let retrying=false;
        async function recover(){
          if(retrying||!player.isConnected)return;
          retrying=true;
          if(!idDrive||!window.practice.getRecording)return fail();
          errorBox.textContent="Preparing recording…";
          try{
            const data=await window.practice.getRecording(idDrive);
            if(!player.isConnected)return;
            backupUrl=URL.createObjectURL(data);
            player.onerror=fail;player.src=backupUrl;
            errorBox.textContent="Recording ready. Press Play.";
            player.onplaying=()=>{errorBox.textContent=""};
            player.play().catch(e=>{if(e.name!=="NotAllowedError")fail()});
          }catch{if(player.isConnected)fail()}
        }
        player.onerror=recover;
        const last=player.querySelector('source:last-child');if(last)last.onerror=recover;else fail();
        const a=answers[i]??={};
        for(const el of all('.paper input,.paper select')){
          const name=el.name, multi=el.type==='checkbox', single=el.type==='radio';
          if(multi)el.checked=(a[name]||[]).includes(el.value);
          else if(single)el.checked=a[name]===el.value;
          else el.value=a[name]||'';
          el.oninput=()=>{
            if(multi){
              const values=all('.paper input:checked').filter(e=>e.name===name).map(e=>e.value);
              if(values.length>Number(el.dataset.choices||el.dataset.limit)){el.checked=false;return}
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
      const key=id+":"+i;
      function displayClip(blob,stored=false){
        if(playback)URL.revokeObjectURL(playback);
        playback=URL.createObjectURL(blob);
        replay.innerHTML=`<audio controls src="${playback}"></audio><a download="Speaking-${id}-${i+1}.${blob.type.includes('mp4')?'m4a':'webm'}" href="${playback}">Download recording</a> <button type="button">Delete recording</button>`;
        replay.querySelector('button').onclick=async()=>{
          if(!confirm('Delete the recording for this question?'))return;
          if(stored){try{await clipStorage(key,"delete")}catch{msg.textContent="Could not delete saved recording. Retry.";return}}
          voiceClips.delete(key);if(gen!==generation||token!==serial)return;URL.revokeObjectURL(playback);playback=null;replay.replaceChildren();msg.textContent='Recording removed';btn.textContent='Record answer';
        };
        btn.disabled=false;btn.textContent='Record again';msg.textContent=stored?'Saved on this device':'Available in this tab';
        if(!stored){
          const keep=document.createElement("button");keep.textContent="Save on device";replay.append(keep);
          keep.onclick=async()=>{
            keep.disabled=true;btn.disabled=true;replay.querySelector("button").disabled=true;
            try{await clipStorage(key,"put",blob);if(gen===generation&&token===serial)displayClip(blob,true)}
            catch{keep.disabled=false;btn.disabled=false;replay.querySelector("button").disabled=false;msg.textContent="Could not save. Download the recording."}
          };
        }else{btn.disabled=true;btn.textContent="Delete before re-recording"}
      }
      btn.disabled=true;
      clipStorage(key).catch(()=>null).then(blob=>{
        if(gen!==generation||token!==serial)return;
        if(blob){voiceClips.set(key,blob);displayClip(blob,true);btn.textContent="Delete before re-recording"}
        else if(voiceClips.has(key))displayClip(voiceClips.get(key));
        else btn.disabled=!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder;
      });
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
            const clip=new Blob(chunks,{type:rec.mimeType});
            if(clip.size)voiceClips.set(key,clip);
            if(gen!==generation||token!==serial)return;
            if(voiceClips.has(key))displayClip(voiceClips.get(key));
            else{btn.disabled=false;btn.textContent="Record answer";msg.textContent="No audio captured. Try again."}
          };
          rec.start();btn.disabled=false;btn.textContent='Stop recording';msg.textContent='Recording…';
        }catch{if(gen===generation&&token===serial){release();btn.disabled=false;msg.textContent='Microphone unavailable. Check browser permissions.'}}
      };
    }
    $('#backPart').onclick=()=>show(pos-1);$('#forward').onclick=()=>show(pos+1);
    $('#section').onchange=e=>show(Number(e.target.value));clock();show(pos);
  }
  return {open,stop,fetchData,loadIllustrations,driveRecordings,driveId,recording,recordingSize};
})();

