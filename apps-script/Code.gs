// Run setup once, then update the existing web app deployment.
let PRIVATE_FOLDER_ID = PropertiesService.getScriptProperties().getProperty("EMF_FOLDER_ID")||"";
const TEACHER_CREDENTIAL_KEY = "teacher_password_credential";

const FOLDER_NAME = "English MF data";
const CHUNK = 4 * 1024 * 1024; // recordings travel in 4 MB pieces

function doGet() { return out({ok: true, app: "english-mf", version: 4}); }

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out({ok: false, error: "bad request"}); }
  try { return out(handle(req)); }
  catch (x) { return out({ok: false, error: "storage unavailable"}); }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// Only catalogue recordings that are still publicly shared are eligible.
const AUDIO_FILES = new Set([
"1-6YmEd45xp8g_dOOJk1NIKYYK3YBqKhr",
"1-GvFue9FbwURw3O5PLkz9Dij3Yh3Y19J",
"1-kpPz4YMgbpXsEP9s2Ew6KUjDzRzaQts",
"10DuLmifqTXnrn6kWiCysD3419opxgoqx",
"10M0cuupNDrAFgq84AJM5KTs6I_YymvAU",
"10SlTS4rUZmvJ7ewGmwlBphhLBaAQp5y0",
"10e_vN3rFtYyU-khVmhxMm0pxGV5HBp3n",
"10hl7QFOCw-AcMwFTrbJ4l_UcfopRcu2N",
"10oKZiNHW1a7eISMIiiWhDK1wQ9Ejpe5C",
"10pn_Va3lt1Jto9SZgpc3K1ChtOWf6tu9",
"10vtJ0cuCA1KN0ga5SSxh7-XMXHy0SVrU",
"10wCRlLduNaANYEbQYoUngnE34iHubg76",
"10yMBQjMF_7uZO0ud2Ju4nrpOCnhjD3mZ",
"11-c9dqT0amUvoRoPM7WiXrI4xVLJBURB",
"1119T44eakPbP1jMKzgbdguZMvyizVz31",
"111llvndRdGfbGysg-oBn8hxC43kZNhds",
"119l1LDwVdlW0cVpSNex-IDi0oWAjP4GR",
"11ABkbIccEYa6n74VHwLvUUK_DtK92w7J",
"11BVzEm4jbO4rmxyLMOwMps0r2cj2J7__",
"11SoOKREeue5RB8EVby_h9viIWV0-18QR",
"11YkN582redjKFhgrkAT8mSxKW4ZfIZsj",
"11jFVa7T-rRzz8zKAt-rLJ1-yWEyhZbsh",
"11pwl5HXpv0fryptOBcGPFImMZhJH063x",
"11srTEqml4NWX5fi6gdrcrlSZkumFQgZr",
"11v_WJee5X2MFt3aQNGz9OVhHuLhjiakE",
"125SkeIH_GhSPHHMAChrzcxzIkg00rytB",
"1275NMum-mmR9Ix2GQOIJEC3Scu0LLNXe",
"128YQ7EswWb5q86W6Us-ZpwePqp5AXhdx",
"12OVaUMWGzW-nZF6cK75rjd0vDd2Lg3X2",
"12OiasrzHjRlkgiJmoYk9UMlTtyeGsBnc",
"12P8_GaVPgwUk5n4NfR-Nb8lEfpMpWPHG",
"12X2t3W9C2iqlv2lFuQFM0UbCKFfWNTox",
"12Y_t5EgHVa5alYiJF6VrPMSi1A9BHLh_",
"12dj690boNnSpSR4cqOnj5UGZlsLspKky",
"12iqczzD4cqDi8v1dh4daMuFKJrn_Mztz",
"12kygGdgKmXcyUWJu-l9Mn7chwjhETbx4",
"12oT4gTNVbeqtE17zaWJkAPj5rpxXK2nF",
"12sp9Gwv8PRO_Ag_MBqqoBG3NP8WG0htW",
"1301xqGgPNippQ0g_MyvzxQx2ec_5yB0V",
"133B2dRd4FDY-VFplS7zg7FrsyI-_gFlQ",
"13KmdcxuHNgfFDc2WdMAxF63piACIAblh",
"13L_9AoeJxvzHclPsIwU0vD-vpPDyne0q",
"13bDdy71l8RqMZ61vKV8UdwSIWvIBtohU",
"13gUaZHSP1RFkwRlPAJq_TwGBmK-d20L8",
"13i_o-0i7mBfW5pcy_wN3lP7B2QfB0_r-",
"13w0_l4I_LWiFHo9JOCtx0cI2O8RcX6JY",
"144Tl4_nLA0tTFB8D0AaTQEfMgQDo7RBV",
"14SsoeQ7M5iqRgyxyWI5MH9Yd76b2N_KT",
"14cJG0tZOv5lSuVBQ9kYNwQzMJ0gBJE7i",
"14menaBts8a1ZEz11uOKCSHY81iEw9rb1",
"14zdWewhkNi-cx40_YyvBfsGsxdiqqTss",
"150YGKDMSP9x88IQuzpPZm1PG4dJzQsy6",
"158jwLx-Px2jyPL2anlS4BIqjNYtyEQec",
"15F7YGGET_u_i0pLdaVdbD328K2woJ4fI",
"15SEYNJVSyf2yMlQ0uGdPuXJH7MM481a5",
"15clMDX8YNupp3_aEhWBs5wVlWDOQ6Mxd",
"15gLIgrOyVIbgoYxxlEk589QT3FqUL_l7",
"15mkEY2SnTD3uPEWyH6eCZ68ew9LVuySe",
"15yN5wwRr29uzVZyFLGi-Wnk52IGbobHK",
"162lcf6JHvSSLCFdk1FAyX6vrG2wGnnHe",
"1675y7lbVTr991i7qrtlE2iNwScOOnkzo",
"16Gy3Sbgrz2J30cCCJGop8IYUAKsJG-oH",
"16jHe6BufZFuGwJ3Gt89afQjd6ZNkHXWx",
"16qXj5Jv4eponYkjFBEnXENykHuAOzj00",
"16w-AaGlDjoG0KNl3PEC8-hxIwW7XV-wo",
"1738Im9r3FWxNuezFVatiHVMJrcv88TsV",
"17HjFLMRhFotzhKGujWONOZ0SwTD39WeR",
"17ImumB1BkSO69hAacGVznVfM6O5-Ol7u",
"17nbbCosbycd6BsmqWTZg-uQkbS3nR0QC",
"189QkLyfwSMPeRoURyyJBiUBRitV1nD_g",
"189qDHMJzsIzUy1lg1wMY5BwE4CFyW70j",
"18PNWfmB3IYIiucGpFg9UJSxIchmTX5wx",
"18fG1NGPOfErk4_XUJ850ZMqgHDSJY1ce",
"18kbxNnR1kwPikxXmIrGv0GKBLX1jSmIm",
"18oRYleFacgiOkGtymjLj5nVG5hqD3QKY",
"18pZqYXmxnW5XUgtEZvpr3Rg0XayQbXlY",
"191NhdVO5bq8oszLpEeOL-eFQoaGkWcoV",
"1979qVi1WM92aEbahJke3_Yx7jjqZ01Sj",
"19OXH7PYO82egCQMkxsxXCQeeZ1kavQB6",
"19lnXBe-lJ283fYdXKFXmvI6N12v6CLg6",
"19t4RyOmiD6771u_U2UTof2dJA06kh6rP",
"19xP_gZh37W5JfTKftDtfbJyNPlC6j_Yy",
"19zc_nvtCNA5QGKJlSyRgnaKyzrnkqEKW",
"1A8fbZo58NSPr4Z8zESe0r4ecQXi-CFa8",
"1A8qNFzH5YAxChEtcvYotEvgaDo5O_H4q",
"1AKUB7MqD9qw7k9g1zHzbQ1yaIMWWai8C",
"1APxiAnqktdllSs3r7BnJRGnJZ-ImjgoT",
"1AVeud6C6E--CxD2YUHz8Zfg9fvBNQtrn",
"1Af9dEha7E_HGor7tmkLho9HUzkhJxlnV",
"1Am9WC5gm-QfuL41GxjBXIul_jwFdM4Kg",
"1AvGnf8FGna0vx-BVsl4Hzu9cisE_iLoI",
"1B0oYYGW4ciz-vBN99aFSD6xBJDUWGAhZ",
"1BASf9RGQVxlhiZfXcZd2ZJSb-ay-S3Ww",
"1BOWbQPhGLEP_DI-QMKs9XHnz2cPUPgDa",
"1BX_sPv8qPQvfkSxYsJXsjoBTcCnKu5Zb",
"1BY0rIgIXtqpoOggw7uiLejBBGrSD5H7x",
"1BYshvekcXxugOHKqcOSuu4K8Qm8EBUh9",
"1BZHsXTTKNCsTgyi8J88_ZbZ8f4bAUa7n",
"1BaPgZLb72u-hLnpSc_bGmKjF7strwEaO",
"1BuAW8imeYHj3Vz4BSf7kTk8c4JYs5ZmM",
"1CVrv-1ILotCCStawLounXpYZ1C4UVCTf",
"1C_61f_IEJECG6wJ5SIQIfCZj3KG6lUMi",
"1Csby4qpxVgJHNRg-A2zsJ0wKeL5QdWiX",
"1D0yDoeYCvg_31Ln9Vj9Cz18MMqOxWvcN",
"1D1frVQQkTwi36hQh2kKBNKM0wgK8Li4J",
"1D7toB-9ZFxhNwPZmiAZRiAPuwy60u6M6",
"1DG_l91wfUoFeBbUkWRllWQ7s3Bv79sl3",
"1DU9KED4pf0VIQYONP1yB0LCWPoWHmt0d",
"1DYDqdIjED0-kjVC-SrXIZi1aRhBQm8PH",
"1Df53NznBgVNfLbE-0vnWbIG5xwO-hnoh",
"1Dh_YnJdaD8abPJaEeP7-AZbPH9GatnO5",
"1DpBqQQLUMWismyuKtoGQG3ZrxojASxzC",
"1ED2TyLWpuPeYtG1bNT7qHMSCcD42nPVh",
"1EHKO5asKLJOHGyZlL1m0nP2bJXjRJbf1",
"1EXXktwk3n0O0YhxBN2vkn_k-5R0yVPTw",
"1EcjeN7g2asLn0coKVtG1aWQmoZftlmqO",
"1EgvTcoSkEy9M_Y7uh6oJSYdrRDACMksU",
"1EvuQO0OPwickPs4N9r5sezjTs08LdNSA",
"1Ew4QvP44h5oqr33H8XvD_PcJ06bd_bqd",
"1F1b1qjlmv5iLQqo8bR0QkApE2b_y5UcF",
"1F5yxXm40HJv03dUSaXMKBLWUtPrqCjeL",
"1FJSfoDCJMa2_tZkeEidh0khveH0M2Zo7",
"1FiMK6AhruWHHJmdDV2s34YWdKimEbhow",
"1FjyG71kMTC_vYZSlvoIkvCx_QWFaaDKM",
"1Fk7dEypEUucOwkAGchObWuXnDR_e8NGw",
"1FsbPvsD5d-MpqVyj9jt89mfrvGoDc9Zu",
"1Fxp-b1J4oyK01sdkIsu03CsTjb56NP5M",
"1G4rZd9G6eQLyoqKyoyqtY54rH0FWeufz",
"1GCojrbMLBdymt6jEbz56Zm0by4iRWFSC",
"1GCzfmlDgmYso5fHjqigt_MKZQ6eHIXD6",
"1GJwV_KqlIG0JLRtDWSDOhMdRyzWx4sid",
"1GcOozRjwQVPyNjIiPzNcyuQ_IdPu18BM",
"1GfOkU1oGsPcTwUHKJ-yknUpmjkFC8OJl",
"1Gwx-6jH0dMdLDxeTOgZUBwMzHutSBtYj",
"1H3WdQZvepoom_P9GG9yM_XrvC6skG3Zf",
"1HGNPISQxfQ4cTDrGhduuIuk1oVKY-bhA",
"1HJaq12EZ_e1yAIW1fyaHWlj3buinh-eS",
"1HPuKooGk0IgXn-ITgtzvW0QO-dLXb-LL",
"1HQ-BjV65C93hnVJMn9n6MqLsOlk2yPAX",
"1HW0VnoI24TlSoTbpiLV_Gj77rjGubYVU",
"1HgPcCuco_y4ff3UsQpaEXdooSlEiqpgY",
"1HkFebtwhoUyZGsr3nRrVjyb22KuVtuns",
"1I2P71Lt6bapjPLn9tveY1QWzV7jEKcGb",
"1I3uCFF9ht2oQgIyFk0OhQUfWgaQqYC-b",
"1I7-LQ_pIBnQBe_D-GwQUPMa8qG22ZKNU",
"1IDhNBUEGaq-r4pyiHph2A5BLfvFrAega",
"1ILrbbhuy6lvE0PsyXysv_dFyW50ofH0L",
"1ISq6-UFXC1821Cv_nZV5FgKYg82SV6Ez",
"1IWtgM7DUHqOzx_jmepZ6pPiwKBb4P0h9",
"1IcXzPxyEacOiQwBG8ozb0OhkVidMeiMY",
"1Inp7EbUQpUL1xWlHX-PlJGQlGfkD78O5",
"1IsbZ0XAvN8IwBJ5ZRVbMFbzIit7kzn2q",
"1JDC45ssrDXkTey-fukfVKg2RU0EsyDbu",
"1JQ8_VMBV31CEtRX7v_gReNk4QHR2OGHD",
"1JXLxhpLfRJcB1NDI7qmTE_yf0-tCXsTI",
"1Ja-J1Ou2Sypt9wzFqiva3Yic-ZBlTeAm",
"1JjiEvjC3SOW-Jd7IeWViPJkluLvE_MEP",
"1Jl6qfeYEQ6PZOMxhEIuldTU1R74PQ0WO",
"1JniTEppOT-F4eXGHZNqU8skMI5ryL38X",
"1JvHryKFzd8iKNZgDFPRSrLEmAcujbeJ4",
"1JvMN45TAF0CbvM3B6-zgUA-IMcnCoDhS",
"1KEkfI5KnBt4YRQ7zNHFUmVSRxtlvzn82",
"1KPBety55S_qP7uurA1awXfZ3HSnd6ECJ",
"1KS3OAWXNptU3lmAk-Z0fTHt4vTYvJGgK",
"1KSseB9dwHj2nflx2410Xt74TXXUlrjds",
"1KUVSJAINDhTKncJLtePdLbamsvrwluMA",
"1KbCXebZ74oCIm9sQdZiIZOo1BasXKDq6",
"1KbjCCKzvUHoqwFJNj956HYNkU_x4k1s4",
"1KckLgL3SNv3a4__ZRui1d8-sLL4sLljB",
"1KdIGWJMGjyBBA-hsTcIE9K-9zqbJNV53",
"1KriwY_FySXElDBAb0WskO4S2SqRTnLOn",
"1KvY-S3f1CkDMujPPGU_XKs-A0-_obGPe",
"1L9jTHrr9VbP1LF9-zSBUQ8b5a4yr9gCi",
"1LAeQdgop_IZeVg4in4WxS7YEpdXeHx73",
"1LVAe3FOtN92ggys6ddPioasciyAhW0Dh",
"1LXSwz0srrR44pDLS2CozxcsWRYNyQbuz",
"1LhZ8qMXicefU59Q5E8BCOy06kQdvy9Uo",
"1LoGcp4l58U2jmSxpnBcoHEVkr0FiFArG",
"1M7kDYTgw0gG3GLZczTJ5pJNexpVHIblt",
"1MRt2qtOi51Lna5TTYv6irR0voLk-lL6W",
"1MYaDT13XomRUqL1cYDSilVVyBj_88MEc",
"1MaG8sNCC249vhRGPXLyR0j4D6lp7BFBW",
"1Mo8rC2mpM8GACYAzo9qdH9-0D8Dcp9jq",
"1MqjdFTf50va6CPOqr5SLLGd5M0GGB8mQ",
"1MzdioFLUdmoYphEKh58SJ1s7oN7pZ-lI",
"1N63OjK07GewqhzYBJzqrpHScOe-BEyVm",
"1NDLGHTSvOJIjjRT9Hbf1hXKOaB7B3F9X",
"1NVhN_jr9PP4CogzrS5kOlLVqvGUvBUtt",
"1NYOyL3MR85HWrBq9OGyUz0meETwHjG2Q",
"1NdbY9EMkS7Wxjd27m7Hrr9-xbgzBTuoe",
"1NdxhiCiw35TaF2igl1tjK3xdUGy8K5VW",
"1NkICBvpNeOv__0MINprnrHjSfx3zS_2n",
"1NpeZJk41WSVUqVcjOcCDDU21mQj7-g8J",
"1NzhJHKq8r5n9Ackh6pTfq-Ss83Pf6K85",
"1O6c4lwys3sxjF2VolyNnyHkuq5yLHVM7",
"1OPOHmy7lw2nen2UxPCpgRT8fosUROZiC",
"1OXVamMwjPrV9LFdX59lsEOGDrscnInZ_",
"1OaEAUlCx2MoQNixcrPQ1CrxwiFctUNN6",
"1ObWZiaspSTxcxq32NfPwf4O2-eX7Bhw8",
"1Ojxh6k3DdgjmDLsyGvE3DAAMRqcpKhb2",
"1OoK_9ByVaPHIzncBnBs-ElJeFrt5MFqe",
"1Owjcwa7sFXeqm6dnEIph51_Ikdicgg5J",
"1PMXlMNT8ms8Ja83u7anB8QPxfSvjH6iE",
"1PXhYZb5Cl5svrke_2bqMvCw9AodlWb7p",
"1PjBq13HFwkWo8iXZVdsBi2FsuZoH4XER",
"1Q-tFblPmoItEflmBZ9ELhXY4P3TvW0uw",
"1Q0de6Ee88HgNbbjsr5M5ZtTjlK5_uPCG",
"1QGjxyGuQkjQb_CqIHN6M1Vy-gchAutxc",
"1QJoHIymwK_pbnMYfVEVFcW7N4ywt0sd5",
"1QJtG9qD5Zvzlm8RNd_QhAZtlI6QPqxi_",
"1QdVrf6npzZSD5yZuWojdteBe2607FBSM",
"1R2SpAA8iCvqhNGswN-BPPhd22Qxazp_Z",
"1R2tUmaIO-jyK5K9p4nQlNM0D_i30fpWP",
"1R9zWU7E6OMDLC24oinNMF1heUvWmdLh4",
"1RIpJrvuU6EZgQ0dZWWFXipRjIjlmW8ZS",
"1RcWMF3-u96QziqxKbt-e8lcopSANhLQH",
"1RgH02lCTaQcoCgeVP-5QawGQVOaeqnUy",
"1RhLCKORX2gBaeKhgmFRDwW24qhCf_5bC",
"1S05XzvrLUC1nnqECXy159klNjjNiyvIF",
"1S0Su9mue08R2vcj4jt-Uk4WbS3x6N98y",
"1S3L4TCXKE7JgGs4F5qzTQbwa_1_SAgcT",
"1S4nWS_FEizd5CnHKvxbudhLAz13jqzJ8",
"1SLzUMyJ_-REsuhRtVnVg7ef3qf8ugBI3",
"1SS37wz7Yg0Igjj9OBMAVxANeCiIiTArD",
"1SglWS6xPkVo0CJMrPNDNP_ljd1EnZuhe",
"1T2QYSH8bmVZcPbzbMNAq-ON0zZo1l1Mq",
"1T2t-Be3Yu1eNbtq0oUc5oukdMpuSZCAq",
"1T5ZO_ShSbZoph_5UMIXfqpgb45V7-rq_",
"1TAslDfUjiG2FObFaVDj0mCtbaP4Y2M08",
"1TIwFnWEx7QQfIeMvutxf7voOGje1G4n0",
"1T_qRS8b7yzLS6Ten6I8Ia9glokZxOYLn",
"1TgqQqLUPZYa3C0-FaBisKrJ864L8oPr5",
"1TmrBdBTAjGCOyfX017ZKcAvTdBaqFF6z",
"1U2bsNmO6ph8l-G8nclSm9N7QI_r1frjq",
"1U55aQx60XYMb2xF143dQkfP-r6iwwvVS",
"1UT2Ouuawrt9OGXr9x1-UknqP9cOY2TNB",
"1UZqbiOeinx4vTheOQg9mwVlfLdUKLkvn",
"1UhAg3clTSI_EuI1QwQuH8KH9is0yBkKM",
"1UjN2UbiimZlAoBUH03PpveEjxHBjEZGg",
"1UjX_UN1hFwQ_1Se_amAgV_vQVxmKmSxQ",
"1VAiZeFLtOVxh3YSBf_68DiKnUmX6fLj9",
"1VTe38tUNxrvTD-4dENsUlm8jVmOu83LM",
"1Va5go7RtzAtCL5S7wSUJePRyZQqLJhye",
"1Vhsihjp9Avwx-HjBgucyXOoOTEu11RbX",
"1Vin6rZoGbs1dcZtHP7ufbrU8DILWhuR8",
"1VpZ4DHS9QwqyzylUaA1u8BEUvazRdvrj",
"1VthH7ksCS_VHLvTwsujSjFuqYkx9ov47",
"1VuM00XBG9VlLnWhwNh1eXAHmI8nhEYtK",
"1WQ-_QzEIveKmlC6jQNvmqHxUCzcDxjnx",
"1WTv_-bgVnq5BK0F3IvhR538puWj_zI6j",
"1WcK2KRDiWivEfROdoQ9hL2Fz83NKQ9Ee",
"1XAN2odboTrkJzQNAs37GolW2f_7XE4Ad",
"1XJFxMic_Kxq-rdBSQPeuva9W27fJaNbW",
"1XKXDwkOZYAr3Y__jDlcPFqjUpuJCCUTg",
"1XTOfTXUhfdGAoKwEGc94426HPJimya5Y",
"1XTdnOL5YeGXbrBKHNfE2BFepOedNdHZJ",
"1XZeP_Z6qRAZSZ7xjhNYgji9Hx-VdYC9_",
"1XeI8Lr86Oz3om18wBSeHuEHgK-Pe0KjC",
"1XeJxSItRRJViXbS0ugpUyOIBtSb_evQQ",
"1Xh3rT8WsFejrFk44ujdIOyNVM4XcQlDu",
"1XknWb7Y5Soyi2uhXFJ_Ua9rWxBvrdnm1",
"1XsCVDax7RmlR59N-U7sxzTIdmre4C8vj",
"1Y-PyiWCCQmsb5-y5VxwHcpCqT0nn2fkp",
"1YOv9SowuSmJHlDH-a4c86vGO3cWgdkLG",
"1YZ5k3e9GUlCLi2LM39-3h1bkkGIUM6DR",
"1YpwbGbbGSr1CSkFgd2ylW6TipHAf4wvF",
"1Yw8XRZd9r4QpuqzbR76XWRbplp_8gr2c",
"1Z2ikG4VD7ml9o2B0RpFax4mSx-ydPKAU",
"1Z7oM3UC7n7Q9nvacf-s-dn0PEjWofECe",
"1ZJC1ks_PQ0GEAopJ8sEDT2ObIUPiIGea",
"1ZYAiAny40VqaaKURMPleQ7ZGxehSQPn9",
"1Z_qVgaCWNlY0i8eAs8SOjbdZfEPbG5AO",
"1ZqTwCPEccmLVBK00nbOn-XcdmE3MGO7I",
"1ZysA5m0tddXboJDF-xeOzpNmagj_LVfb",
"1_2Y0qzZ7cMyjaykHBJRyA_8K0iYxBDP3",
"1_A2FtxzJfG-bYv6sNjrPBB4XEzYvKo-f",
"1__IvQifxwicnRJyG9cffK32qLC65LdQX",
"1_mMzak-TDQOhvHwGXQZZViJyQx1_vSB2",
"1_mUDhNZiXebY_6nYrdxUOdZNOMwiAlTd",
"1_yzIkyVpvKzdc54jEm29ucldQv7o23IZ",
"1a0rsJNA3-waWEY_S03ZGMKIHyLF84rok",
"1aHJ0ZUmyIJWnURVoDX7VosuiavarKYKq",
"1aOkvSavuMWBOWLab8GhmUEHZsXJw4WQQ",
"1aVxBQWHdWChz8Iak8r873DturxtDoVXc",
"1amk5YeL0PsbdkGdpnmhQAHlFWR2LE_ET",
"1b7jgrRFz1OhStFVpJOgWO99j-uLs5-Nm",
"1bAptOtHG0-yEV2axK_RcG8z6otAu-78s",
"1bGw_A-HjNZ_3MdNsWrBUVYPll_QV3UaD",
"1bHIt62tPvlwVdOVmlXwyfZatDOAdlqOa",
"1bNki6YYZ1DOmxSohRMUm4TyWV5RsK_kz",
"1bWjG2TCmBojIU1dihvaw87uxuN7fmfLD",
"1bXJvRRxmaidseqoABreLlt_uBZN4aChg",
"1bc1QavnklqfC0JeCJjSDv88OTvet5BgX",
"1bp3mSX32otfU8Xr6BEPswUOfYDW27Xjc",
"1c7Weeqj8spAdhYJ2A_W6-6mipyHuSgA8",
"1cQksH5XeDt1HMfS3j94xy1EcbUGdx1UX",
"1cUf_-aqRUioRPpS0GQ_rToMjH5-xIZfM",
"1cWveRZI6pCdsqj_Cp4qjoecH3o-o30au",
"1cY8ZepbIJXdNcR5vlBRP3l0Y7YWlyVb3",
"1cbiI8dpFH1yS9RICZsjwWg_pHrc36zwu",
"1ct1TESbh2xX3r0DCgpfRDkqLN7jpwQKh",
"1dUsEhj5iRXp-2Hpe8T2ecrdcf0Jym9a8",
"1dXLD5E_cQV9_da5er6sJBg5OTmOXOxFT",
"1dXjB_fIQz1fyankoaQKmT31rP7egOeMS",
"1dZYh1QFsdLTH6UPb0F54ON2oBsVbP2fs",
"1dbiH0kGFEXueg-nKnu9iDt7Kpnh6zBv8",
"1dxlEebZvtuHSmdir4hxVuI7PIqcnpUYe",
"1eDYWV8plpmQ62PMNzXAmu0llze3kgVe4",
"1eJgWi3KMfaJ_texonWKcNuPLOGwZyIwt",
"1eTeHalPspUenh1F_bOw96HSAzQUbR37g",
"1eYD5RNErNN1MUxb9YKyNFwYCc0WdVtQQ",
"1enUA3oTkor_97hpMKJt-8c7QAmjlLnOL",
"1er_IJcZ9lahkA_99edtGXVTI6tTqpJac",
"1etAYyzsUxryuNYBnOSZout0vE8PgPHg4",
"1euFrSNjw1FfvS_9lEetXV_s8J2UEUsxS",
"1fCgDmnJoHpkoVl0YCOeSWyVoCLOch8WH",
"1fIZO9HdzMF2XylrFRQsfAwo0XbKzxEW8",
"1fOaOOS4JoilkcBqmjSSv7fL7QkDD0udB",
"1fVFg7I0Kqm4JpOyB7B5Xqd8PoWlNWrE-",
"1fpt2p9dCituyn8ATzPRCPpSrYYMtQMTY",
"1fqwdDgsfzVklydN7DvLXIMygRb2ydTTw",
"1g0VgL1xxi2GYPSCqasEOu_cVJAuN_8Xn",
"1g2-SlMyMvakmj7g0c0xypBQmAMV93uqp",
"1gA4QEhvCxl_Qw3-FcWhlPwNW02xZVW-R",
"1gD0DvoL-1wuWXNrjhCnLzJkNXeKNf9Fs",
"1gIpiCehNdJkx09HSEcAXWr5y5EVcRiAu",
"1gb4hd1gEpnniCs6DwBfwV3hWMgyp3qec",
"1gnHOqTtqpB4rg89NmlVJoGB6LBD8-6t5",
"1grknSWhHFa9E1EnWH9JLRrA52_2xNAwX",
"1gsnCpbsHeXf3m2CQHMBjFI2_mQKSneIm",
"1guB3y-kIVtY2yvHbF8ArZLwM4sFIn14n",
"1gybdjext_znhybXCdLMIqsyiTonphpHA",
"1htmJI0Ep-8OQvLCzuAM_iEDm78Pw1yCR",
"1hx4hHJxszTyJ0nn-thkjUVGYgAvmpdbO",
"1iLSLOO-oRzin932NE2fuT7Ym7nTXtI2d",
"1iLhcx3dh_4ZvzkU0QzLxeN6VxsVTN3_Q",
"1iLq7QrnDipACREh5uk5qAsZfnD-Tf-8r",
"1iQg6gEpUXjtQbXvu3yvNigMnfFcXLiML",
"1iVRY7CVEGsdSWTRoKWb7QU_l78HcxDbA",
"1ipwOVM4h0E2Gs_IXNWc0-Z1khBILPVo8",
"1jJawhf4iz5feuFpiqXyMjL8B42FXt-Zz",
"1jOGb9PoLC73urI8vsPaOYg5J_tjT767X",
"1jVHBApxfzuUHvcuMan0Jr6WqJr7Ya3tl",
"1jhIySy518hl3UEzJcR04yUuWRCZszaM9",
"1jov44T5fl_SwiJbmytqfkaeRvgOdIwR3",
"1jrQGlu5GeQKnSN696qjyCmEYAevBdwgy",
"1jxMPQZd-xmC66w4VncKTFkS3Ioktihr0",
"1jy50spxSV2PZ2IFY9-oT8UelKVGAmXNC",
"1k0mNggjnFItt-mx14NhgLH9JgbBrRlaF",
"1k4S-TyvnnbYMNj3dHu4pRh56cJtZNEt_",
"1kMBiub19s6vhzLsX4Sm9DQbAr9ttkcmM",
"1kPmCLl_wvLvzkRYTgCvNUWyNOeNoj4DG",
"1kqfdfuR05TG8caiHlOSMo0KepVbkwoc9",
"1ktKBBwaf_x2DXbxZ2QIkSr_fzA1W-Nz8",
"1kwkLujL9KwIgMcd4ixgP9IMDOGqOKWwY",
"1l4Q0clR1QQlhEr3YZHv2qJccOmsjzIy8",
"1lCkKLMlRtRfgj84ua_KMZ3dNa5GIASm7",
"1laWCvwHi8-iQw2-qe8GnhXx5--f-nmxt",
"1lkkEyLJL052AZl0dX_93j_MmJCB8iw8P",
"1ll6llA1nrKY6tfXgER1gVmmQmdxvOpuL",
"1mR2UUOq53tIC0uxckA0fHRoterBeRVDB",
"1mSDuF2OUE3wuP2t0Dc-tkLU3-a-WQ8aq",
"1mU5sP42n-SrpK98ibzPhuOVGXPUCvNQy",
"1maTjfS5a67L0dtavmxdxEL5jxUOqZ3Eu",
"1mh2AX14Qv2_rasTuj_TTxU0q7Z3GmptU",
"1mpUJr-2RDVkADZw1pue01WAXW4MTJHjZ",
"1n6Pc5QHOLBTZy_cEPbkbDYRzVbJwV1-M",
"1n8aC7Ho6XoO-t8Q493kYp8R4uV1V22hq",
"1nP6ah8GHIppfwCTg09TjQ-ZbdBHZWiM2",
"1nQO1hqgJgo4XZwIBr4CX6RaxsByXPVUB",
"1nYV2nTDXjYNXJa9BLTrXcEaLrG3qLojV",
"1ncVNW4_9jAHLJF_CuhgCPkPB8EqsLzfX",
"1nj4RXEqtWy3cSw1zu2uOByZ7axrsZV7R",
"1noqPI2ThvhwgApU3sSa6JXIBH-YpcUxQ",
"1nyFFoRzd7AdB2AiOvyv5EfKdFvTlTHPL",
"1nyJQDleheluJcZ2rJhXbkHTD73agnM-Y",
"1oBu1fW-d4JistRaF7bVTrSosfTZKgzNv",
"1oFuWOSX7DwL-as5zAsfsRa4SmUni4M3n",
"1oMuiO3o-8LNpfTL_XPNJmuxxlTAPVS_z",
"1oNMAeVGZD8My9W3kcqGb4Ssty_q1zk1V",
"1oRB_5LAEnj7ufEOQHOXFdtBFhrWqJH24",
"1oU1_85ol674cN4QaLBfG8JZD7-cLUx-3",
"1odfN1rHYvcbP0-xdit32ExDIwCYWLOGE",
"1oz5XIV3KeGgaYtNKA5zizYuLLD81CMdx",
"1p0-Hc9fDra7EL3uduCqMv0Hj0Zu3IBrX",
"1p4rkEaJ3rXXMboL8qtMmX3HWJNtEpGgm",
"1p7Tt_0OisVZ5bISNYvxGe8Wgngz17AWm",
"1pRWPDWwYzaeDN-kutaJU4aT-ZOMAhIEz",
"1pdrcDBTssWqMK5EBpjLxJywcOKkqkWho",
"1pjZKDI0AXHCrICJLRRnMLm4WRrdqr5rx",
"1ppNXDeHpnv6UXk0h7rDsPa6tNYKxL13R",
"1q6n-kKtqB4JT_tMlee2DO3mxuqhVzwul",
"1qY1V-We0qKsthKNlWhuuQ0TMbj2hCsJK",
"1qa2zp1-7NfZnHS37KxEeK6YPLPdVphdh",
"1qb7sgXgftQDo3PGp-oCBncvVJ0peu2xH",
"1qcYGWOaFd4oo6dCspDsqEM6Hpl7sCfNX",
"1qxI0d3XGcf3sWMTWwiMRmRAdrXN5V_Z3",
"1r0ywCyA0RfXOJS4hNp0uihvsm0IIzXGJ",
"1r12xPST-CYBtJ0jM-tiZeaK9byBAXKk0",
"1r71bgpA8-GHmbDzRdsF6gR_-fXDIGnAn",
"1rRAOyGkDS4gxGagHvhuHoYHnOT9KsjzH",
"1rXmhbFTUnO0VUSNkHgcni0_MG7avl4CZ",
"1rZ5GliOIaCkeVbaZ0ZBVjh74ljEOxtUG",
"1rhrTbsTxNxCfbz4VDYN497W5g46GkzmG",
"1ri2AWhh2Vxx4IBPWDmkK0z2PusZNt9Ik",
"1rj9MR93hWFvRWuNGH2O-hxMBCmq5eiZy",
"1rjDzpD470SW2dn2NFj6AoClgc9-5vAcH",
"1rl7mEtB-h90i77_EF_cIQUEqozdZg324",
"1rql4_zPx9tb8Ar1PE53t6iSh3j1Ep4Bv",
"1rth_hH6WC7uabpS8hJ7WEt7lKt4JKyLC",
"1rxAKYRCltXIiG5EHkG-Fi42Ye3VZEHFa",
"1s-SL4L5JDrrR2l1WuYu21lUY7ZnnixHD",
"1s4OxN-B9bCnPPCtmmhOVbcQXbHKTAQkg",
"1s6h5MYdpA3lGVnBnH0yrgBP_0pLHuI3l",
"1s6jYXQDb7wCWsfeZsnTkL85_v7cv84D5",
"1s7XaAThWyybhEsHueNc5SPWB42zLwST-",
"1sJudPCCAr6rgmVvxsXI22AgkSRAMaTmC",
"1sNtf6IGziX_mYoA-U6p40upDtzGQwD6w",
"1sZOj-mfZjJTKa4Hx0IVC_1FgVGJe0oxj",
"1sfvusJYS6LRUEu6lBAigJkPtg4T-Ar18",
"1slFz57JHAM_3W7h0idPD_hInaf7ZDhxB",
"1t32SkFz0ghEnGMCqY71U2oYs4qWU7y0x",
"1t3RUN43n1vylldvU5zDRl04oWGFZKLfe",
"1tAYLPeDPTYo-Yr6rT3cQD2ONYwGnjVQd",
"1tISsv3YFMNggQJbsucpLBoTWNkwNFSBJ",
"1tLwfEGIPZzq23Q66GxJBHvugYtIyCm2J",
"1tLxuRRAu0QGK_Z9ors0Doj8Y_G9Mt8Yg",
"1tNGC9ZuJp8VhWQbGEpWhEmz0aRlfzPhb",
"1tSrAnh0BfnA20nqM2yMoyioUSHIrt8AD",
"1trw0seNYUKJ-RcxLFf5yd46wBfmYA-RW",
"1tsCTG7xhVElutdYki5uLzqeM0WzJc-hw",
"1ty1lzX-CoBywtOUMtdjRXUqkiHGeDGvs",
"1uGmdl6ivrwu3MWxDr489z5xfITrwEr7b",
"1uIGX1QiedT5h_iK_dYp2IswOTwqofT16",
"1uK0EGlVFbXcZmmZA-cXe1Nujl92btp4k",
"1uLzjjP4T5BP8WNPUHTGZHUdlMVSPAA3t",
"1uPeXrwmgcrR-0FKDOQdfVJL34IM410U8",
"1uZ1WPnPUE65UIcYtaH8_BejdWMI7Uae0",
"1urom4lzv5rBUnpFy9EvHRz1xKROSHBgg",
"1uvgJpnkTf96y7Bg4YnMFZUmJaqQ_83V5",
"1uvjRBjvsfQcxPojWwdlAt3gysqC-L4vP",
"1v4q0rr9Gel29qsZBbXmoZxhSi7c_wKTH",
"1vVh40ST0szDV6Zd6gZnR2MnI-qjkcM_S",
"1vlPZy8N-c6KZ46P2bn4MKg2k3ypjvBN1",
"1vqoGyeBO9Q48ZS_aVzWuZuqa9WCfhn8R",
"1vujCoLYXBuXgYuj7sSPvtUGVnFhy1lN0",
"1wBWYXPUzxvNOBlwUGxsFfA-u6bCEd3yT",
"1wOXacXFu-oEkujJpkC_q0o0J-bjXOW1n",
"1wOhfSadgsklbQHau_nquwCxYUZNpgm6R",
"1wPIBaQ1m6S7EjzcjzNWUjMjhKaW8kt7m",
"1w_j1WZJpoeCJILi-Tjg0KRBq9EcilXir",
"1ww_xRhLhHnz-XlbFsonOgwKuLE1p1y1Y",
"1x-ku0ePoitRska7hT2CNdcItbUhXupV8",
"1xXdQioEx5w9qzSQnGimUAP_KkTbhiCVm",
"1xbRsM7dOMrANJzrNIiGGXfPHhEssc3et",
"1yA_LPFO0jJ8JkehrzUHAAkgdW8lkUXua",
"1yvKUFDk1KgUlhuYEIA_-Tfz9M5gvXntt",
"1yx7AHOLRD5OrS-Nzpd7r6kpjqkqs4hPq",
"1z9q7ZVhLJUPXm7CdOpGoimkV3PUK5ogD",
"1zNhDyVdfYjKdGC5SVaHsdKpe9WLNCUkv",
"1zRAeRwlMdYbVvecCI3trOiGkceZ-uHC7",
"1zegrxj65G4G6K8MALndc5lqyFbHyYMAw",
"1zfwUE93le1F33UUrJxXvZKaJ1EJT0uCB",
"1zjQLjq8JE0mARVvqcJQc7BTtX7crPgOE"
]);
function getRecording(id){
  if(!AUDIO_FILES.has(id))return {ok:false,error:"unknown recording"};
  const file=DriveApp.getFileById(id);
  if(file.isTrashed() || ![DriveApp.Access.ANYONE,DriveApp.Access.ANYONE_WITH_LINK].includes(file.getSharingAccess()) ||
     file.getSize()>26000000 || !/\.(mp3|m4a|wav)$/i.test(file.getName()))return {ok:false,error:"unavailable"};
  const blob=file.getBlob();
  return {ok:true,mime:/\.m4a$/i.test(file.getName())?"audio/mp4":/\.wav$/i.test(file.getName())?"audio/wav":"audio/mpeg",data:Utilities.base64Encode(blob.getBytes())};
}
function newSession(device){
  const token=Utilities.getUuid()+Utilities.getUuid();
  CacheService.getScriptCache().put("session:"+token, JSON.stringify({device,salt:teacherCredential().salt}), 10800);
  return token;
}
function handle(r) {
  const a = String(r.action || "");
  if(a==="recording")return getRecording(r.id);
  if(a==="logout"){
    if(r.session&&isTeacher(r)) CacheService.getScriptCache().remove("session:"+r.session);
    return {ok:true};
  }
  if(a==="practiceScore")return practiceScore(r);
  if(typeof r.pw==="string"&&r.pw){
    const cache=CacheService.getScriptCache(), key="login:"+digestId(String(r.device||"")).slice(0,35);
    if(Number(cache.get(key))>=6)return {ok:false,error:"password"};
    if(!isTeacher(r)){locked(()=>cache.put(key,String(1+Number(cache.get(key)||0)),300));return {ok:false,error:"password"}}
    cache.remove(key);
  }
  if (a === "openTests") return {ok: true, tests: Object.values(readJson("tests.json", {}))
    .filter(t => !internal(t)&&t.status === "open"&&(!t.individual||r.id===t.id)).map(t => ({id: t.id, title: t.title, hasCode: !!String(t.code || "").trim(), updatedAt: t.updatedAt || 0}))};
  if (a === "getTest") return getTest(r);
  if (a === "getMedia") return getMedia(r, isTeacher(r));
  if (a === "findAttempts") return {ok: true, attempts: findAttempts(r.first, r.last,r.device)};
  if (a === "putAttempt") return putAttempt(r.attempt, isTeacher(r),r.device,r.code);
  // ----- teacher -----
  if (!isTeacher(r)) { Utilities.sleep(800); return {ok: false, error: !teacherCredential() ? "password not set" : "password"}; }
  if (a === "changeTeacherPassword") return locked(() => {
    if (!isTeacher(r) || !isTeacher({pw:r.currentPassword})) return {ok:false,error:"current password"};
    const password=r.newPassword;
    if (typeof password!=="string" || password.length<8 || password.length>256 || password===r.currentPassword)
      return {ok:false,error:"invalid new password"};
    const salt=Utilities.getUuid();
    PropertiesService.getScriptProperties().setProperty(TEACHER_CREDENTIAL_KEY,JSON.stringify({salt,digest:teacherPasswordDigest(password,salt)}));
    return {ok:true,session:validDevice(r.device)?newSession(r.device):null};
  });
  if (a === "teacherData") {
    const tests=readJson("tests.json", {});
    return {ok:true,version:4,session:r.pw && validDevice(r.device)?newSession(r.device):undefined,tests:Object.values(tests),attempts:allWorks(tests)};
  }
  if (a === "putTest" || a==="publishTests") return exclusive("tests.json",() => {
    const docs=a==="putTest"?[r.test]:r.tests;
    if(!Array.isArray(docs)||!docs.length||docs.length>3)return {ok:false,error:"bad test"};
    const v=readJson("tests.json",{});
    for(const t of docs){
      if(!t||!/^[A-Za-z0-9_-]{1,80}$/.test(t.id)||!t.listening||!t.reading||!t.writing||
        /^emf_/i.test(t.id)||t.keys||(t.individual&&!norm(t.code)))return {ok:false,error:"protected"};
      delete t.forStudent;v[t.id]=t;
    }
    writeJson("tests.json",v);
    return {ok:true};
  });
  if(a==="deleteTest")return exclusive("tests.json",()=>{const v=readJson("tests.json",{});if(internal(v[r.id]))return {ok:false,error:"protected"};delete v[r.id];writeJson("tests.json",v);return {ok:true}});
  if (a === "putMedia") {
    const id = String(r.id || ""), part = Number(r.part) || 0;
    if (id==="m_readingKeysV3"||!/^m_\w+$/.test(id)) throw new Error("bad media");
    const name = "media_" + id + "." + part, old = fileIn(name); if (old) old.setTrashed(true);
    folder().createFile(Utilities.newBlob(Utilities.base64Decode(r.data), r.mime || "application/octet-stream", name))
      .setDescription(JSON.stringify({parts: Number(r.parts) || 1, mime: r.mime || ""}));
    return {ok: true};
  }
  if (a === "deleteAttempt")return {ok:false,error:"Use an individual retake to preserve history"};
  if (a === "check") return {ok: true};
  return {ok: false, error: "unknown action"};
}

function teacherCredential() {
  const stored=PropertiesService.getScriptProperties().getProperty(TEACHER_CREDENTIAL_KEY);
  return stored ? JSON.parse(stored) : null;
}
function teacherPasswordDigest(password,salt) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,salt+":"+password,Utilities.Charset.UTF_8));
}
function isTeacher(r) {
  if(r.session && validDevice(r.device) && typeof r.session==="string" && r.session.length===72){
    const v=JSON.parse(CacheService.getScriptCache().get("session:"+r.session)||"null");
    return !!v && v.device===r.device && v.salt===teacherCredential()?.salt;
  }
  if (typeof r.pw!=="string") return false;
  const credential=teacherCredential();
  if (credential) return teacherPasswordDigest(r.pw,credential.salt)===credential.digest;
  return false;
}

/* ----- tests: students get open tests only, without the answer keys ----- */
function getTest(r) {
  const t = readJson("tests.json", {})[r.id];
  if (internal(t)|| (t.status !== "open" && !isTeacher(r))) return {ok: false, error: "closed"};
  const code = String(t.code || "").trim();
  if (code && norm(r.code) !== norm(code) && !isTeacher(r)) {
    // a student who already started this test comes back without the code
    const mine = findAttempts(r.first, r.last,r.device).some(x => x.testId === t.id);
    if (!mine) return {ok: false, error: "code"};
  }
  return {ok: true, test: isTeacher(r) ? t : forStudent(t)};
}
function forStudent(t) {
  t = JSON.parse(JSON.stringify(t));
  delete t.code;delete t.privateLabel;delete t.keys;delete t.aliases;
  ["listening", "reading"].forEach(s => ((t[s] && t[s].parts) || []).forEach(p => (p.groups || []).forEach(g => {
    if (typeof g.src === "string") g.src = g.src.replace(/\[[^\]]*\]/g, "[]");
    if (g.type === "multi") g.answers = [];
    else if (g.answers && typeof g.answers === "object") Object.keys(g.answers).forEach(k => { g.answers[k] = g.type === "gap" ? [] : ""; });
    (g.questions || []).forEach(q => { q.answer = ""; });
  })));
  t.forStudent = true;
  return t;
}

/* ----- recordings and pictures ----- */
function getMedia(r, teacher) {
  const id = String(r.id || ""), part = Number(r.part) || 0;
  if (!/^m_\w+$/.test(id)) return {ok: false, error: "bad media"};
  if (!teacher) {
    if(id==="m_readingKeysV3")return {ok:false,error:"closed"};
    const open = Object.values(readJson("tests.json", {})).filter(t => t.status === "open");
    if (!open.some(t => JSON.stringify(t).indexOf('"' + id + '"') >= 0)) return {ok: false, error: "closed"};
  }
  const f = fileIn("media_" + id + "." + part);
  if (!f) return {ok: false, error: "no media"};
  let info = {}; try { info = JSON.parse(f.getDescription() || "{}"); } catch (x) {}
  return {ok: true, parts: info.parts || 1, mime: info.mime || f.getMimeType(), data: Utilities.base64Encode(f.getBlob().getBytes())};
}

/* ----- students' answers: one file per test ----- */
function attemptFiles() {
  const it = folder().searchFiles("title contains 'attempts_' and trashed = false"), list = [];
  while (it.hasNext()) list.push(it.next());
  return list;
}
// Existing attempts_... files are immutable. Current versions live in individual files.
function digestId(s){
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8)).replace(/=+$/,"");
}
function studentKey(first,last){return norm(first+" "+last)}
function slot(t,first,last){
  return "work3_"+digestId(t.individual ? "individual:"+t.id : studentKey(first,last))+"_"+t.id+".json";
}
// Only acquisition and release of a lease take the shared lock. Never hold it during Drive I/O.
function exclusive(name,fn){
  const props=PropertiesService.getScriptProperties(), key="lease:"+digestId(name), token=Utilities.getUuid();
  const acquired=locked(()=>{
    const old=JSON.parse(props.getProperty(key)||"null");
    if(old&&old.until>Date.now())return false;
    props.setProperty(key,JSON.stringify({token,until:Date.now()+390000}));return true;
  });
  if(!acquired)return {ok:false,error:"busy"};
  try{return fn()}finally{
    locked(()=>{const a=JSON.parse(props.getProperty(key)||"null");if(a&&a.token===token)props.deleteProperty(key)});
  }
}
function allWorks(tests,first,last,device){
  const result=new Map(),mine=device!==undefined;
  if(mine&&!validDevice(device))return [];
  const who=studentKey(first,last);
  function add(x){
    if(!x||!x.id)return;
    if(mine&&(who!==studentKey(x.first,x.last)||x.ownerHash!==teacherPasswordDigest(device,x.id)))return;
    if(x.archived){result.delete(x.id);return}
    const rec=Object.assign({},x,{testTitle:x.testTitle||tests[x.testId]?.title||""});
    delete rec.ownerHash;result.set(x.id,rec);
  }
  attemptFiles().forEach(f=>Object.values(parse(f)).forEach(add));
  const prefix=mine?"work3_"+digestId(who)+"_":"work3_";
  const it=folder().searchFiles("trashed = false and title contains '"+prefix+"'");
  while(it.hasNext()){const f=it.next();if(f.getName().startsWith(prefix))add(parse(f))}
  if(mine)Object.values(tests).filter(t=>t.individual).forEach(t=>{const a=readJson(slot(t,first,last),null);if(a)add(a)});
  return Array.from(result.values());
}
function findAttempts(first,last,device){
  if(!validDevice(device)||studentKey(first,last).length<2)return [];
  return allWorks(readJson("tests.json",{}),first,last,device);
}
function validDevice(d){return typeof d==="string"&&/^[a-f0-9-]{36}$/.test(d)}
function putAttempt(r,teacher,device,code){
  if(!r||!/^s\w{1,79}$/.test(r.id)||!/^[\w-]{1,80}$/.test(r.testId)||r.preview||!r.ans||
     ![r.first,r.last].every(x=>typeof x==="string"&&x.trim()&&x.length<=120)||JSON.stringify(r).length>180000)return {ok:false,error:"bad attempt"};
  if(!teacher&&!validDevice(device))return {ok:false,error:"bad device"};
  const tests=readJson("tests.json",{}),t=tests[r.testId];
  if(!t||internal(t))return {ok:false,error:"closed"};
  if(!r.ans||!["listening","reading","writing"].every(k=>r.ans[k]&&typeof r.ans[k]==="object"&&Object.values(r.ans[k]).every(x=>typeof x==="string")))return {ok:false,error:"bad answers"};
  const name=slot(t,r.first,r.last);
  return exclusive(name,()=>{
    let old=readJson(name,null);
    if(!old){
      const v=readJson("attempts_"+safe(t.id)+".json",{});
      old=v[r.id]||Object.values(v).find(x=>studentKey(x.first,x.last)===studentKey(r.first,r.last));
    }
    if(old&&(r.id!==old.id||old.archived||studentKey(old.first,old.last)!==studentKey(r.first,r.last)))return {ok:false,error:"taken"};
    const time=Date.now();
    if(teacher){
      if(!old||!["submitted","checked"].includes(old.status)||!r.grade)return {ok:false,error:"missing"};
      writeJson(name,Object.assign({},old,{grade:r.grade,status:"checked",savedAt:time,serverAt:time}));
      return {ok:true};
    }
    const ownerHash=teacherPasswordDigest(device,r.id);
    if(old&&old.ownerHash!==ownerHash)return {ok:false,error:"taken"};
    if(!old&&(t.status!=="open"||(norm(t.code)&&norm(t.code)!==norm(code))))return {ok:false,error:"closed"};
    if(old&&(old.status!=="in-progress"||(old.savedAt>r.savedAt&&r.status!=="submitted")))return {ok:true,kept:true,status:old.status};
    const rec={id:r.id,testId:t.id,first:r.first,last:r.last,testTitle:t.title,ownerHash,serverAt:time,
      startedAt:old?.startedAt||time,savedAt:Number.isSafeInteger(r.savedAt)?Math.min(r.savedAt,time+120000):time,
      status:r.status==="submitted"?"submitted":"in-progress"};
    for(const k of ["ans","flags","part","question","taskIndex","pane","section","started","ends","leaves","exits","leftNotice"])
      if(Object.prototype.hasOwnProperty.call(r,k))rec[k]=r[k];
    const base=tests[t.repeatOf]||t;
    const order=["listening","reading","writing"].filter(k=>base.refs?(!!base.refs[k]||(k==="writing"&&base.refs.speaking)):!!(base[k]?.parts?.length||base[k]?.tasks?.length));
    if(rec.status==="submitted"){rec.submittedAt=time;rec.section="done"}
    else if(!order.includes(rec.section))return {ok:false,error:"bad section"};
    rec.leaves=Array.isArray(rec.leaves)?rec.leaves:[];rec.started={};rec.ends={};rec.late=!!old?.late;
    for(const k of order){
      const idx=order.indexOf(k),cur=rec.section==="done"?order.length:order.indexOf(rec.section);
      if(old?.started?.[k]||idx<cur||(idx===cur&&r.started?.[k])){
        const start=old?.started?.[k]||time;
        const duration=k==="listening"?(metadata().listeningSeconds[base.refs?.listening]||2700):(base.refs?.speaking?840:base[k]?.seconds||3600);
        rec.started[k]=start;rec.ends[k]=old?.ends?.[k]||start+1000*duration;
        if(old?.section===k&&time>rec.ends[k]+30000)rec.late=true;
      }
      if(old?.section&&order.indexOf(old.section)>idx)rec.ans[k]=old.ans[k];
    }
    if(old?.section&&order.indexOf(old.section)>order.indexOf(rec.section)&&rec.section!=="done")return {ok:true,kept:true,status:old.status};
    writeJson(name,rec);return {ok:true,status:rec.status};
  });
}
function internal(t){return !t||t.deleted||/^emf_/i.test(t.id)||!!t.keys}
let metadataCache;
function metadata(){
 if(!metadataCache)metadataCache=readJson("assessment-meta-v3.json",{listeningSeconds:{},multiQuestions:{}});
 return metadataCache;
}
function practiceScore(r){
  if(!validDevice(r.device)||!r.refs||!r.answers)return {ok:false,error:"bad request"};
  const cache=CacheService.getScriptCache(),k="practice:"+r.device;
  const until=Number(cache.get(k)||0);
  if(until>Date.now())return {ok:false,error:"wait",retryAfter:Math.ceil((until-Date.now())/1000)};
  cache.put(k,String(Date.now()+30000),30);
  const unavailable={};
  const all=readJson("tests.json",{}),bank=all.emf_bank_v1||{},scores=[];
  for(const subject of ["reading","listening"]){
    const id=r.refs[subject];if(typeof id!=="string"||!/^[\w-]+$/.test(id))continue;
    if(Object.values(all).some(t=>t.status==="open"&&(t.refs?.[subject]===id||t.id===id))){unavailable[subject]="active assignment";continue;}
    const keys=subject==="reading"?readJson("media_m_readingKeysV3.0",{})[id]:bank.keys?.[bank.aliases?.[id]||id];
    if(!keys){unavailable[subject]="no answer key";continue;}
    let correct=0,marked=0,pending=0;
    const ans=r.answers[subject]||{},skip=new Set((metadata().multiQuestions[subject+":"+id]||[]).flat());
    for(const [n,values] of Object.entries(keys)){
      if(skip.has(+n)||!Array.isArray(values)||!values.length){pending++;continue}
      marked++;if(norm(ans[n])&&values.some(x=>norm(x)===norm(ans[n])))correct++;
    }

    scores.push({label:subject==="reading"?"Reading":"Listening",correct,marked,pending});
  }
  return {ok:true,scores,unavailable};
}

/* ----- the Drive folder ----- */
function folder(){
  if(!PRIVATE_FOLDER_ID)throw Error("Run setup first");
  const f=DriveApp.getFolderById(PRIVATE_FOLDER_ID);
  if(f.isTrashed()||f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error("Check private folder access");
  return f;
}
function fileIn(name) { const it = folder().getFilesByName(name); while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) return f; } return null; }
function parse(f){return JSON.parse(f.getBlob().getDataAsString("UTF-8"));}
function readJson(name, def) { const f = fileIn(name); return f ? parse(f) : def; }
function writeJson(name, v) { const s = JSON.stringify(v), f = fileIn(name); if (f) f.setContent(s); else folder().createFile(name, s, "application/json"); }
function locked(fn) { const l = LockService.getScriptLock(); l.waitLock(25000); try { return fn(); } finally { l.releaseLock(); } }
function safe(s) { return String(s || "").replace(/[^\w]/g, ""); }
function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/£/g, "").replace(/\s+/g, " ").replace(/[.,!?]+$/, "").trim(); }

function setup(){
  if(!PRIVATE_FOLDER_ID){
    const it=DriveApp.getFoldersByName(FOLDER_NAME);
    const chosen=it.hasNext()?it.next():DriveApp.createFolder(FOLDER_NAME);
    if(it.hasNext())throw Error("Set EMF_FOLDER_ID to the intended private folder");
    PRIVATE_FOLDER_ID=chosen.getId();
    PropertiesService.getScriptProperties().setProperty("EMF_FOLDER_ID",PRIVATE_FOLDER_ID);
  }
  const f=folder();
  if(!fileIn("tests.json"))writeJson("tests.json",{});
  if(!teacherCredential()){
    const password=Utilities.getUuid(),salt=Utilities.getUuid();
    f.createFile("Teacher login.txt","https://ooamsteloo-eng.github.io/english-mf/#teacher\nTemporary password: "+password+"\nChange it after login.");
    PropertiesService.getScriptProperties().setProperty(TEACHER_CREDENTIAL_KEY,JSON.stringify({salt,digest:teacherPasswordDigest(password,salt)}));
  }
  Logger.log("Ready");
}