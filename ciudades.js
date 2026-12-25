/* Ciudades con aeropuerto, de más a menos conectadas. Datos: OpenTravelData y GeoNames (CC BY 4.0). Código|ciudad|país|zona horaria|otros nombres */
window.ZONAS='America/Chicago,America/New_York,Europe/London,America/Denver,Europe/Berlin,Europe/Istanbul,Europe/Paris,Europe/Amsterdam,America/Detroit,America/Los_Angeles,Asia/Tokyo,Australia/Sydney,America/Sao_Paulo,America/Phoenix,Europe/Moscow,Asia/Dubai,Africa/Addis_Ababa,Europe/Vienna,Asia/Qatar,America/Toronto,Australia/Brisbane,Europe/Madrid,Asia/Tehran,Asia/Jakarta,Asia/Shanghai,Asia/Bangkok,Europe/Brussels,Africa/Johannesburg,Asia/Manila,Asia/Kolkata,Pacific/Tahiti,America/Panama,Europe/Zurich,Pacific/Auckland,Africa/Nairobi,Australia/Perth,America/Vancouver,America/Bogota,Australia/Melbourne,America/Mexico_City,America/Anchorage,Europe/Rome,Asia/Kuala_Lumpur,America/Edmonton,Asia/Singapore,Pacific/Port_Moresby,Europe/Stockholm,America/Santiago,Asia/Makassar,America/Lima,Europe/Helsinki,America/Argentina/Buenos_Aires,Africa/Cairo,Europe/Athens,Europe/Lisbon,Asia/Novosibirsk,Asia/Hong_Kong,Europe/Warsaw,America/Cancun,Pacific/Guadalcanal,Asia/Riyadh,Asia/Seoul,Asia/Ho_Chi_Minh,Asia/Muscat,Asia/Kathmandu,America/Recife,Europe/Copenhagen,Pacific/Efate,Asia/Yakutsk,Asia/Taipei,Pacific/Honolulu,America/Juneau,Australia/Adelaide,America/Tijuana,Europe/Oslo,Europe/Dublin,Pacific/Tarawa,Pacific/Fiji,Africa/Casablanca,Europe/Prague,Africa/Lagos,Africa/Algiers,America/Puerto_Rico,Asia/Colombo,America/Nome,Africa/Dar_es_Salaam,Europe/Bucharest,Asia/Jerusalem,America/Sitka,America/Nassau,Europe/Kyiv,Asia/Kuching,Europe/Budapest,America/Winnipeg,America/Caracas,America/Cuiaba,America/Iqaluit,Europe/Luxembourg,Asia/Kuwait,Australia/Darwin,America/Nuuk,America/Manaus,America/Monterrey,Asia/Dhaka,Asia/Yekaterinburg,Asia/Amman,Atlantic/Reykjavik,Africa/Kampala,Europe/Riga,Asia/Karachi,Asia/Almaty,Asia/Vladivostok,America/Indiana/Indianapolis,Africa/Maputo,Pacific/Noumea,America/Bahia,Africa/Tunis,America/La_Paz,America/Belize,Indian/Antananarivo,America/Kentucky/Louisville,Asia/Beirut,Asia/Urumqi,Asia/Bahrain,Indian/Maldives,America/Belem,America/Guayaquil,Africa/Abidjan,America/Rankin_Inlet,Asia/Jayapura,Asia/Irkutsk,America/Costa_Rica,America/Halifax,Asia/Kabul,Africa/Accra,America/Guatemala,Africa/Kigali,Asia/Macau,America/Port_of_Spain,Atlantic/Canary,America/Lower_Princes,America/Fortaleza,Europe/Belgrade,America/El_Salvador,Asia/Sakhalin,America/Boise,Asia/Yangon,America/St_Thomas,America/Santo_Domingo,Asia/Vientiane,Africa/Luanda,America/Goose_Bay,Europe/Simferopol,Europe/Minsk,Atlantic/Azores,America/Havana,Indian/Mahe,Africa/Kinshasa,Europe/Chisinau,Europe/Sofia,America/Mazatlan,Europe/Vilnius,Africa/Lusaka,Europe/Zagreb,Indian/Mauritius,America/Inuvik,Asia/Krasnoyarsk,Africa/Khartoum,America/Argentina/Cordoba,Asia/Nicosia,Africa/Lome,America/St_Barthelemy,Africa/Bamako,Asia/Pontianak,America/Grand_Turk,Africa/Dakar,Asia/Tashkent,America/Jamaica,Europe/Samara,Indian/Reunion,Australia/Hobart,Europe/Tallinn,Asia/Baghdad,Africa/Mogadishu,America/Regina,Pacific/Guam,America/Maceio,America/St_Johns,Africa/Douala,America/Cayman,America/Tegucigalpa,Atlantic/Cape_Verde,Asia/Omsk,Asia/Tbilisi,America/Aruba,America/Scoresbysund,America/Thule,Africa/Lubumbashi,Africa/Ouagadougou,Europe/Skopje,America/Guadeloupe,Africa/Harare,America/Montevideo,Europe/Tirane,Europe/Malta,Asia/Yerevan,Asia/Ashgabat,America/Hermosillo,Asia/Baku,America/Port-au-Prince,Europe/Kaliningrad,Indian/Comoro,Africa/Windhoek,Africa/Libreville,America/Antigua,Pacific/Marquesas,Africa/Juba,America/Argentina/Mendoza,America/Argentina/Catamarca,America/Barbados,Africa/Blantyre,Indian/Mayotte,Asia/Aqtau,Europe/Guernsey,Asia/Magadan,America/Resolute,Europe/Jersey,Australia/Lindeman,America/Campo_Grande,Asia/Phnom_Penh,Africa/Ndjamena,Atlantic/Madeira,Africa/Gaborone,Europe/Ljubljana,America/Cambridge_Bay,America/Chihuahua,Asia/Bishkek,America/Asuncion,Africa/Niamey,Africa/Tripoli,Europe/Sarajevo,Asia/Brunei,Pacific/Wallis,America/Merida,America/Santarem,Africa/Porto-Novo,America/Martinique,Africa/Djibouti,Asia/Atyrau,America/Argentina/Salta,America/Managua,Africa/Conakry,Asia/Kamchatka,America/Yakutat,Pacific/Pohnpei,Asia/Barnaul,America/Moncton,Europe/Volgograd,America/Ciudad_Juarez,Africa/Nouakchott,Europe/Saratov,America/Tortola,Africa/Brazzaville,Europe/Bratislava,America/Rio_Branco,America/Metlakatla,America/Blanc-Sablon,Pacific/Rarotonga,America/Araguaina,America/Porto_Velho,America/St_Lucia,Africa/Ceuta,Australia/Broken_Hill,America/Argentina/Rio_Gallegos,America/Curacao,Asia/Chita,America/Punta_Arenas,Pacific/Chuuk,Pacific/Kwajalein,America/Guyana,Pacific/Bougainville,America/Adak,Africa/Mbabane,Africa/Bujumbura,America/Grenada,Asia/Tomsk,Pacific/Majuro,America/Dawson,America/Argentina/Ushuaia,Asia/Thimphu,Africa/Maseru,Africa/Malabo,Europe/Isle_of_Man,Africa/Monrovia,America/Dawson_Creek,Asia/Aqtobe,Asia/Novokuznetsk,Africa/Freetown,Pacific/Kosrae,America/Argentina/Tucuman,Europe/Astrakhan,Europe/Podgorica,Africa/Banjul,Australia/Lord_Howe,Atlantic/Bermuda,America/Whitehorse,Asia/Samarkand,America/Marigot,America/Indiana/Vincennes,America/Coyhaique,America/Argentina/San_Luis,Asia/Oral,America/Argentina/San_Juan,America/Dominica,Asia/Aden,America/Menominee,America/Glace_Bay,Pacific/Gambier,America/Matamoros,America/Atikokan,Europe/Ulyanovsk,Pacific/Galapagos,America/Cayenne,Africa/Asmara,Pacific/Saipan,Asia/Qyzylorda,Asia/Qostanay,Pacific/Tongatapu,America/Boa_Vista,Africa/Bangui,Asia/Anadyr,America/Argentina/La_Rioja,Asia/Dushanbe,Africa/El_Aaiun,America/St_Vincent,America/St_Kitts,Africa/Bissau,Africa/Sao_Tome,Europe/Gibraltar,Pacific/Palau,Indian/Christmas,Pacific/Apia,America/Eirunepe,Asia/Dili,Indian/Cocos,Asia/Ulaanbaatar,America/Noronha,Europe/Kirov,America/Argentina/Jujuy,America/Paramaribo,America/Montserrat,America/Kralendijk,America/Anguilla,Pacific/Funafuti,Europe/Mariehamn,Atlantic/Faroe,Asia/Damascus,Arctic/Longyearbyen,Pacific/Easter,America/Fort_Nelson,Pacific/Chatham,Pacific/Norfolk,Pacific/Kiritimati,Atlantic/Stanley,Atlantic/St_Helena,Pacific/Pago_Pago,Pacific/Niue,America/Miquelon,Pacific/Nauru'.split(',');
window.CIUDADES=`CHI|Chicago|US|0|DPA MDW ORD PWK RFD ZUN
FTW|Fort Worth|US|0|AFW DFW FWH
ATL|Atlanta|US|1|FTY JAO PDK
LON|Londres|GB|2|London BQH LCY LGW LHR LTN QQK QQP QQS
DFW|Dallas|US|0|ADS DAL FTW JDB RBD
DEN|Denver|US|3|APA BFK BJC QWM
NYC|Nueva York|US|1|New York City EWR JFK JRA JRB LGA NBP NES NWS
FRA|Fráncfort del Meno|DE|4|Frankfurt am Main HHN QEF QGV ZRB
IST|Estambul|TR|5|Istanbul ISL SAW
WAS|Washington|US|1|BOF BWI DCA GBO IAD JPN MTN ZBP
PAR|París|FR|6|Paris BVA CDG JDP JPU LBG LYY MPE ORY
MSP|Mineápolis|US|0|Minneapolis FCM MIC STP
AMS|Ámsterdam|NL|7|Amsterdam DJK ZYA
DTT|Detroit|US|8|DET DTW YIP
SEA|Seattle|US|9|BFI LKE PAE
HOU|Houston|US|0|CXO DWH EFD IAH IWS JDX JGQ JWH
LAX|Los Ángeles|US|9|Los Angeles CCD JBP JID JLX JWC ONT QLO VNY
STL|San Luis|US|0|St. Louis CPS SUS ZSV
CLT|Charlotte|US|1|QWG
SFO|San Francisco|US|9
TYO|Tokio|JP|10|Tokyo HND LMJ NRT OKO SGS TYQ
BOS|Boston|US|1|BNH JBC PSM ZRU ZTO ZTY
EWR|Newark|US|1|ZME
ZME|Iselin|US|1|EWR
SYD|Sídney|AU|11|Sydney BWU LBH RSE WSI XYS
SAO|São Paulo|BR|12|Sao Paulo CGH GRU RTE VCP
PHX|Phoenix|US|13|AZA DVT LUF MSC SCF ZBS ZSY
LAS|Las Vegas|US|9|BLD HSH LSV VGT
MOW|Moscú|RU|14|Moscow DME JQF JQO SVO VKO XRK ZIA ZKD
DXB|Dubái|AE|15|Dubai DCG DJH DST DWC NHD XEU XHB XNB
ADD|Addis Abeba|ET|16|Addis Ababa
VIE|Viena|AT|17|Vienna XWC XWT XWW
DOH|Doha|QA|18|DIA
YTO|Toronto|CA|19|XLQ YBZ YHM YKF YKZ YTZ YYZ
BNE|Brisbane|AU|20|XQN
BCN|Barcelona|ES|21|XJB YJB YJD
THR|Teherán|IR|22|Tehran IKA
MUC|Múnich|DE|4|Munich AGB AGY AUB ZMU
JKT|Yakarta|ID|23|Jakarta CGK HLP
CAN|Cantón|CN|24|Guangzhou NSZ PFT ZIY ZTI
BKK|Bangkok|TH|25|DMK
BRU|Bruselas|BE|26|Brussels CRL XNL ZYR
JNB|Johannesburgo|ZA|27|Johannesburg GCJ HLA QRA
MAD|Madrid|ES|21|TOJ XOC XTI
ORL|Orlando|US|1|ISM MCO SFB
MNL|Manila|PH|28|SGL TRP
BJS|Pekín|CN|24|Beijing EKG NAY PEK PKX
DEL|Delhi|IN|29
PPT|Papeete|PF|30
PTY|Panamá|PA|31|Panama City PAC
ZRH|Zúrich|CH|32|Zuerich ZLP ZLQ
SHA|Shanghái|CN|24|Shanghai HQZ PVG
AKL|Auckland|NZ|33|MHB XNZ
MIA|Miami|US|1|AVT EKW FLL FXE MPB OPF TMB TNT
SLC|Salt Lake City|US|3
NBO|Nairobi|KE|34|WIL
PER|Perth|AU|35|JAD XPO
YVR|Vancouver|CA|36|CXH XEA YDT YXX
BOG|Bogotá|CO|37|Bogota
MEL|Melbourne|AU|38|AVV KAH MBW MEB XOM
MEX|Ciudad de México|MX|39|Mexico City AZP NLU TLC
BET|Bethel|US|40|JBT
ROM|Roma|IT|41|Rome CIA FCO IRR IRT XRJ
YMQ|Montreal|CA|19|XAX XLM YHU YMX YMY YUL
KUL|Kuala Lumpur|MY|42|SZB XKL
QYG|Generic Railway Station for Germany 2|DE|4
KMG|Kunming|CN|24
YYC|Calgary|CA|43
ANC|Anchorage|US|40|EDF FRN MRI
SIN|Singapur|SG|44|Singapore MCR QPG TGA XSP
PHL|Filadelfia|US|1|Philadelphia BBX MUV PNE PSQ TTN ZFV ZHC ZTN
SZX|Shenzhen|CN|24|FYG HHO HNZ ZYK ZYX
MAN|Mánchester|GB|2|Manchester QQM ZMP
DUS|Düsseldorf|DE|4|Duesseldorf MGL NRN QDU
MIL|Milán|IT|41|Milan BGY IMR IPR LIN MXP PMF XIK XNC
BOM|Mumbai|IN|29|NMI
POM|Puerto Moresby|PG|45|Port Moresby
STO|Estocolmo|SE|46|Stockholm ARN BMA NYO VST XEV
SCL|Santiago de Chile|CL|47|Santiago ULC
UPG|Makassar|ID|48
LED|San Petersburgo|RU|14|Saint Petersburg FVS RVH ZLK
BER|Berlín|DE|4|Berlin QPP QWB QWC SXF TXL
XIY|Xi'an|CN|24
LIM|Lima|PE|49
HEL|Helsinki|FI|50|HEC HEM HEN HVT
FAI|Fairbanks|US|40|EIL FBK MTX
XRE|Reading|GB|2
FLL|Fort Lauderdale|US|1|FBT FXE ZFT
BUE|Buenos Aires|AR|51|AEP BBE EZE
CAI|El Cairo|EG|52|Cairo CCE SPX
MFR|Medford|US|9
ATH|Atenas|GR|53|Athens
LIS|Lisboa|PT|54|Lisbon ZYD
GVA|Ginebra|CH|32|Geneva ZHT
OVB|Novosibirsk|RU|55
HKG|Hong Kong|HK|56|HHK HHP HKC XJH
WAW|Varsovia|PL|57|Warsaw RWA
CUN|Cancún|MX|58|Cancun
HIR|Honiara|SB|59
JED|Jeddah|SA|60
PDX|Portland|US|9|HIO TTD
JCN|Inchon|KR|61|Incheon ICN
BZN|Bozeman|US|3
BLR|Bengaluru|IN|29
CTU|Chengdú|CN|24|Chengdu HZU TFU XTX
AUH|Abu Dabi|AE|15|Abu Dhabi AYM AZI DHF XBW ZVJ
SEL|Seúl|KR|61|Seoul GMP ICN SSN XSM
BSB|Brasilia|BR|12
BHZ|Belo Horizonte|BR|12|CNF PLU
HPN|Condado de Westchester|US|1|Westchester County
SGN|Ciudad Ho Chi Minh|VN|62|Ho Chi Minh City LTH
ADQ|Kodiak|US|40|KDK
MCT|Mascate|OM|63|Muscat
SAN|San Diego|US|9|CLD MYF NKX NZY SDM SEE TJX
BWI|Baltimore|US|1|GBO MTN ZBP
KTM|Katmandú|NP|64|Kathmandu
WLG|Wellington|NZ|33
REC|Recife|BR|65
CHC|Christchurch|NZ|33
OSA|Osaka|JP|10|ITM KIX UKB
RIO|Río de Janeiro|BR|12|Rio de Janeiro GIG RRJ SDU SNZ
HYD|Hyderabad|IN|29|BPM
CPH|Copenhague|DK|66|Copenhagen RKE ZGH
VLI|Port Vila|VU|67|Port-Vila
YKS|Yakutsk|RU|68
TPE|Taipéi|TW|69|Taipei TSA
SUB|Surabaya|ID|23
HNL|Honolulu|US|70
RUH|Riad|SA|60|Riyadh RMH RUJ
FUK|Fukuoka|JP|10
JNU|Juneau|US|71
ADL|Adelaida|AU|72|Adelaide XHX ZII
TIJ|Tijuana|MX|73|TJX
BNA|Nashville|US|0
OSL|Oslo|NO|74|RYG TRF XZO ZZN
CNS|Cairns|AU|20
YZF|Yellowknife|CA|43
DUB|Dublín|IE|75|Dublin
GDL|Guadalajara|MX|39
TPA|Tampa|US|1|CLW KYO MCF PIE SPG TPF
TRW|Tarawa|KI|76
CKG|Chongqing|CN|24|CKF CKJ CKP YGA
STR|Stuttgart|DE|4|ZWS
NAN|Nadi|FJ|77
TEB|Teterboro|US|1
CCU|Calcuta|IN|29|Kolkata
PIT|Pittsburgh|US|1|AGC
DPS|Bali|ID|48|Denpasar
BLQ|Bolonia|IT|41|Bologna IBT
MAA|Chennai|IN|29
CMN|Casablanca|MA|78
PRG|Praga|CZ|79|Prague PFL VOD XYG XYJ
NKG|Nankín|CN|24|Nanjing NKJ
RDU|Raleigh|US|1
WUH|Wuhan|CN|24|WHN WHZ
BHX|Birmingham|GB|2|QQN ZBC
LOS|Lagos|NG|80
EAP|Basilea-Mulhouse|FR|6|EuroAirport Basel-Mulhouse-Freiburg BSL MLH ZBA ZDH
SNA|Santa Ana|US|9
QLS|Lausana|CH|32|Lausanne
DTM|Dortmund|DE|4|DTZ
EDI|Edimburgo|GB|2|Edinburgh ZXE
ALG|Argel|DZ|81|Algiers
SJU|San Juan|PR|82|SIG
CMB|Colombo|LK|83|BYV DGM KEZ RML
OTZ|Kotzebue|US|84
HGH|Hangzhou|CN|24|HHL HZD XZH
HAM|Hamburgo|DE|4|Hamburg LBC OBZ XFW ZMB
BSL|Basilea|CH|32|Basel EAP ZBA ZDH
CEB|Ciudad de Cebú|PH|28|Cebu City
BRS|Brístol|GB|2|Bristol BPR TPB
DAR|Dar es-Salam|TZ|85|Dar es Salaam
BUH|Bucarest|RO|86|Bucharest BBU OTP
HAN|Hanói|VN|25|Hanoi
BOB|Bora Bora|PF|30|VTP
NGO|Nagoya|JP|10|NGY NKM
SHE|Shenyang|CN|24|VWA
SAC|Sacramento|US|9|MCC MHR SCK SMF
LYS|Lyon|FR|6|GNB LYN XRV XYD XYL
PMI|Palma|ES|21
MDE|Medellín|CO|37|Medellin EOH
TLV|Tel Aviv|IL|87|SDV
AMD|Ahmedabad|IN|29
YEA|Edmonton|CA|43|XZL YED YEG YXD
MRS|Marsella|FR|6|Marseille XRF
OME|Nome|US|84
SJC|San José|US|9|San Jose RHV ZJO
KTN|Ketchikan|US|88|WFB
DLG|Dillingham|US|40
NAS|Nasáu|BS|89|Nassau
IEV|Kyiv|UA|90|KBP QOF QOH
AYT|Antalya|TR|5
MYY|Miri|MY|91
BUD|Budapest|HU|92|XXJ XXQ
CPT|Ciudad del Cabo|ZA|27|Cape Town
OKA|Okinawa|JP|10|DNA
POA|Porto Alegre|BR|12
SON|Luganville|VU|67
ANK|Ankara|TR|5|ESB
ESB|Esenboğa|TR|5|Esenboga
SPK|Sapporo|JP|10|CTS OKD
TOS|Tromsø|NO|74|Tromso
DLC|Dalian|CN|24|DBL
CGN|Colonia|DE|4|Koeln BNJ QBB QKL QKU
OGG|Kahului|US|70
YWG|Winnipeg|CA|93|XEF
NCE|Niza|FR|6|Nice
CCS|Caracas|VE|94
AGP|Málaga|ES|21|Malaga YJM
VCE|Venecia|IT|41|Venice TSF XVQ XVY
CGO|Zhengzhou|CN|24|HSJ TTZ
CGB|Cuiabá|BR|95|Cuiaba
KLW|Klawock|US|71
CMH|Columbus|US|1|LCK OSU
SHJ|Sarja|AE|15|Sharjah
AUS|Austin|US|0|EDC MMR
PBI|West Palm Beach|US|1|DJT LNA WPT ZWP
YFB|Iqaluit|CA|96
BED|Bedford|US|1
GLA|Glasgow|GB|2|PIK ZGG
CSX|Changsha|CN|24|DDV
LUX|Luxemburgo|LU|97|Luxembourg
KWI|Ciudad de Kuwait|KW|98|Kuwait City
DRW|Darwin|AU|99|XJG
SUV|Suva|FJ|77
SFJ|Kangerlussuaq|GL|100
TBF|Tabiteuea North|KI|76
MAO|Manaos|BR|101|Manaus PLL
MTY|Monterrey|MX|102|NTR
BGO|Bergen|NO|74|QFV
OAK|Oakland|US|9|JCE OBT
SZG|Salzburgo|AT|17|Salzburg ZSB
BOO|Bodo|NO|74
ABV|Abuja|NG|80
DAC|Daca|BD|103|Dhaka
XWS|Swindon|GB|2
RFP|Uturoa|PF|30|UFP
TAO|Qingdao|CN|24
TSV|Townsville|AU|20
SVX|Ekaterinburgo|RU|104|Yekaterinburg
AMM|Ammán|JO|105|Amman ADJ
MES|Medan|ID|23|KNO
HTO|East Hampton|US|1
LNZ|Linz|AT|17|LZS
KOJ|Kagoshima|JP|10
AKN|King Salmon|US|40
TSN|Tianjín|CN|24|Tianjin TJJ TJW XTA XTF
FRG|Farmingdale|US|1
HRB|Harbin|CN|24|HBV PFA
REK|Reikiavik|IS|106|Reykjavik KEF RKV
EBB|Entebbe|UG|107
RIX|Riga|LV|108
QYX|Upsala|SE|46|Uppsala
POK|Sankt Pölten|AT|17|Sankt Poelten
YOW|Ottawa|CA|19|XDS XGE YND YRO ZIF
KHI|Karachi|PK|109
JAX|Jacksonville|US|1|CRG NEN NIP VQQ
ALA|Almatý|KZ|110|Almaty BXJ
FMY|Fort Myers|US|1|RSW
LHW|Lanzhou|CN|24|LZD LZX
VVO|Vladivostok|RU|111
CLE|Cleveland|US|1|BKL CGF
IND|Indianápolis|US|112|Indianapolis
MPM|Maputo|MZ|113
EIN|Eindhoven|NL|7|ZYE
KWE|Guiyang|CN|24|EMJ
NCL|Newcastle-upon-Tyne|GB|2|Newcastle upon Tyne
QQY|York|GB|2
HID|Horn Island|AU|20
NOU|Numea|NC|114|Noumea GEA
MSY|Nueva Orleans|US|0|New Orleans NBG NEW
SSA|Salvador|BR|115
BKI|Kota Kinabalu|MY|91|ZWR
TYN|Taiyuan|CN|24|TYC
TRD|Trondheim|NO|74|XZT
TUN|Túnez|TN|116|Tunis
ANR|Amberes|BE|26|Antwerp ZAY ZWE ZYZ
SRZ|Santa Cruz de la Sierra|BO|117|VVI
HET|Hohhot|CN|24
NNG|Nanning|CN|24|ZNG
BZE|Ciudad de Belice|BZ|118|Belize City TZA
TNR|Antananarivo|MG|119
TLS|Toulouse|FR|6|TXQ
QGL|Hauptbahnhof St. Gallen|CH|32
XMN|Xiamen|CN|24
ALC|Alicante|ES|21|ACQ YJE
SDF|Louisville|US|120|LOU
JOG|Yogyakarta|ID|23|YIA
ACK|Nantucket|US|1
BEY|Beirut|LB|121
XNN|Xining|CN|24
URC|Ürümqi|CN|122|UEruemqi
KOE|Kupang|ID|48
BAH|Bahréin|BH|123|Kingdom of Bahrain
GEG|Spokane|US|9|SFF SKA
MLE|Malé|MV|124|Male
RTM|Rotterdam|NL|7|QRH
MKE|Milwaukee|US|0|MWC ZML
BEL|Belém|BR|125|Belem
PUS|Busán|KR|61|Busan XMB
UIO|Quito|EC|126
TNA|Jinan|CN|24
WUX|Wuxi|CN|24|WUB WXR
MKC|Kansas City|US|0|JCI MCI OJC
NUE|Núremberg|DE|4|Nuremberg ZAQ
ABJ|Abiyán|CI|127|Abidjan
JUV|Upernavik|GL|100
VLC|Valencia|ES|21|YJV
TAE|Daegu|KR|61|XDK
YRT|Rankin Inlet|CA|128
AMQ|Ambon|ID|129
BPN|Balikpapan|ID|48
HKT|Phuket|TH|25
CHS|North Charleston|US|1
DMM|Dammam|SA|60|DMS XZF
LAE|Lae|PG|45
AER|Sochi|RU|14
IKT|Irkutsk|RU|130
HAK|Haikou|CN|24
SJO|San José|CR|131|San Jose SYQ
BUR|Burbank|US|9
CWB|Curitiba|BR|12|BFH
NAP|Nápoles|IT|41|Naples INP NHR ZMF ZMI ZMJ
YHZ|Halifax|CA|132|XDG YAW YWF
DJJ|Jayapura|ID|129
BFS|Belfast|GB|2|BHD
LPB|La Paz|BO|117
ZNZ|Zanzíbar|TZ|85|Zanzibar
DUT|Dutch Harbor|US|40
PWM|Portland|US|1
KBL|Kabul|AF|133
ACC|Accra|GH|134
BIL|Billings|US|3
GOH|Nuuk|GL|100
GAL|Galena|US|40
SFY|Springfield|US|1|BAF BDL CEF ZSF
KCH|Kuching|MY|91|ZGY
VRN|Verona|IT|41|VBS XIX
UMD|Uummannaq|GL|100
GUA|Ciudad de Guatemala|GT|135|Guatemala City
KGL|Kigali|RW|136
NTE|Nantes|FR|6|QJZ
OMA|Omaha|US|0|MIQ OFF
CBB|Cochabamba|BO|117
ISB|Islamabad|PK|109
CBR|Canberra|AU|11
KHN|Nanchang|CN|24|NHG YHJ
HUH|Fare|PF|30|HFP
MHD|Mashhad|IR|22
HFD|Hartford|US|1|BDL ZRT
CVG|Cincinnati|US|1|LUK
MFM|Macao|MO|137|Macau AZM HKM XZM YFT
HAJ|Hanóver|DE|4|Hannover HBZ ZVM ZVR
NGB|Ningbó|CN|24|Ningbo NBD NBR XZG
INN|Innsbruck|AT|17|IOB
CLO|Santiago de Cali|CO|37|Cali
HFE|Hefei|CN|24|HFR KFI
POS|Isla Trinidad|TT|138|Trinidad
BOD|Burdeos|FR|6|Bordeaux ZFQ
LBA|Leeds|GB|2|BRF ZFC ZLZ
WNZ|Wenzhou|CN|24
SYZ|Shiraz|IR|22
CDB|Cold Bay|US|40
LPA|Gran Canaria|ES|139|Las Palmas de Gran Canaria
SXM|Isla de San Martín|SX|140|Sint Maarten
BRN|Berna|CH|32|Bern ZDJ
SVQ|Sevilla|ES|21|EVI XQA
CGA|Craig|US|71
RNO|Reno|US|9
ALB|Albany|US|1|ZLY
FOR|Fortaleza|BR|141
BEG|Belgrado|RS|142|Belgrade BJY
SAL|San Salvador|SV|143|ILS
GOT|Gotemburgo|SE|46|Gothenburg GSE XWL
MBA|Mombasa|KE|34
UUS|Yuzhno-Sajalinsk|RU|144|Yuzhno-Sakhalinsk
CNX|Chiang Mai|TH|25
IZM|Esmirna|TR|5|Izmir ADB IGL
FAT|Fresno|US|9|FCH
RAB|Rabaul|PG|45
BOI|Boise|US|145
CGQ|Changchun|CN|24|VWB
JQA|Qaarsut|GL|100
RGN|Rangún|MM|146|Yangon
RIC|Richmond|US|1|ZRD
SAV|Savannah|US|1|SVN
STT|Isla de Santo Tomás|VI|147|Saint Thomas Island SPB
INC|Yinchuan|CN|24
TYS|Knoxville|US|1
SDQ|Santo Domingo|DO|148|JBQ
AGM|Tasiilaq|GL|100
TCI|Tenerife|ES|139|Santa Cruz de Tenerife TFN TFS
TUS|Tucson|US|13|AVW DMA
PSP|Palm Springs|US|9|UDD
SAT|San Antonio|US|0|MDA RND SKF SSF
ZAZ|Zaragoza|ES|21|RZG XZZ
VTE|Vientiane|LA|149
ORF|Norfolk|US|1|NGU
PUJ|Punta Cana|DO|148
LAD|Luanda|AO|150|NBJ
YYR|Happy Valley-Goose Bay|CA|151
SBA|Santa Bárbara|US|9|Santa Barbara SZN
SIP|Simferópol|UA|152|Simferopol
TJM|Tiumén|RU|104|Tyumen
NQZ|Astaná|KZ|110|Astana
FOC|Fuzhou|CN|24
GYE|Guayaquil|EC|126
JAV|Ilulissat|GL|100
MRY|Monterrey|US|9|Monterey OAR
EYW|Cayo Hueso|US|1|Key West NQX
JJN|Quanzhou|CN|24
GDN|Gdansk|PL|57|RGD
GVX|Gävle|SE|46|Gaevle QYU
SYX|Sanya|CN|24
ABQ|Alburquerque|US|3|Albuquerque
BRW|Utqiagvik|US|40
MVY|West Tisbury|US|1
HOM|Homer|US|40
MSQ|Minsk|BY|153|MHP
CTA|Catania|IT|41
ONT|Ontario|US|9
OXF|Oxford|GB|2|OXQ
ODB|Córdoba|ES|21|Cordoba CBA XOJ
GZO|Gizo|SB|59
JAI|Jaipur|IN|29
TAH|Tanna|VU|67
MSN|Madison|US|0
PDL|Ponta Delgada|PT|154
HAV|La Habana|CU|155|Havana UPB
QQX|Bath|GB|2
YXL|Sioux Lookout|CA|93
CJU|Jeju|KR|61|Jeju City
SOQ|Sorong|ID|129
ANI|Aniak|US|40
KRR|Krasnodar|RU|14
GAU|Guwahati|IN|29
KRK|Cracovia|PL|57|Krakow VKR
SBP|San Luis Obispo|US|9|CSL
QGY|Győr|HU|92|Gyor
SEZ|Mahé|SC|156|Mahe
CRK|Angeles City|PH|28
ZUH|Zhuhai|CN|24|HZI ZGN ZIU ZUI
BDL|Windsor Locks|US|1
FIH|Kinsasa|CD|157|Kinshasa FIS NLO
KUS|Kulusuk|GL|100
OPO|Oporto|PT|54|Porto ZYJ
MKK|Ho‘olehua|US|70|Ho'olehua
TRN|Turín|IT|41|Turin ITT TPY ZTC
RMO|Chisináu|MD|158|Chisinau KIV
YNT|Yantái|CN|24|Yantai
PVD|Providence|US|1|ZRV
SOF|Sofía|BG|159|Sofia
ISP|Islip|US|1
DRS|Dresde|DE|4|Dresden DRX XIR
LEJ|Leipzig|DE|4|XIT ZHZ
SJW|Shijiazhuang|CN|24|LCT QSJ
HGU|Mount Hagen|PG|45
MEM|Memphis|US|0
BTH|Batam|ID|23
KIS|Kisumu|KE|34
BTV|Burlington|US|1
SJD|San José del Cabo|MX|160|San Jose del Cabo
PMO|Palermo|IT|41
OKC|Oklahoma City|US|0|PWA TIK
SWA|Shantou|CN|24|IBD
TAB|Tobago|TT|138
VNO|Vilna|LT|161|Vilnius
COK|Cochín|IN|29|Kochi
LUN|Lusaka|ZM|162
JHB|Johor Bahru|MY|42
LIL|Lille|FR|6|XDB XFA
BIO|Bilbao|ES|21|BFB YJI
SYR|Siracusa|US|1|Syracuse ZYQ
MDC|Manado|ID|48
ZAG|Zagreb|HR|163|ZGC
BRI|Bari|IT|41|BAU
ILD|Lleida|ES|21|QLQ
IXC|Chandigarh|IN|29
MRU|Mauricio|MU|164|Republic of Mauritius
YEV|Inuvik|CA|165
NLP|Mbombela|ZA|27|MQP
IFN|Isfahán|IR|22|Isfahan
KJA|Krasnoyarsk|RU|166|KCY
TTE|Ternate Island|ID|129
KRT|Jartum|SD|167|Khartoum
PNQ|Pune|IN|29
MED|Medina|SA|60|Madinah
COR|Córdoba|AR|168|Cordoba
LCA|Lárnaca|CY|169|Larnaca
BRQ|Brno|CZ|79|ZDN
LFW|Lomé|TG|170|Lome
SGC|Surgut|RU|104
DAY|Dayton|US|1|FFO MGY
ABZ|Aberdeen|GB|2|ZXA
YQT|Thunder Bay|CA|19
NUS|Norsup|VU|67
IBZ|Ibiza|ES|21
FKB|Karlsruhe|DE|4|KJR XET ZCC
KRL|Korla|CN|24
LXA|Lhasa|CN|24
PKR|Pokhara|NP|64|PHH
LKO|Lucknow|IN|29
PGM|Port Graham|US|40
SBH|San Bartolomé|BL|171|Saint Barthelemy
BKO|Bamako|ML|172
SPR|San Pedro|BZ|118
JAC|Jackson|US|3
PNK|Pontianak|ID|173
LHE|Lahore|PK|109
PLS|Providenciales Island|TC|174
IDR|Indore|IN|29
KYN|Milton Keynes|GB|2|ZFH
SKG|Salónica|GR|53|Thessaloniki
UFA|Ufá|RU|104|Ufa
YVP|Kuujjuaq|CA|19
DKR|Dakar|SN|175|DSS
DSS|Thiès|SN|175|Thies
YLW|Kelowna|CA|36
XOU|Segovia|ES|21
FLR|Florencia|IT|41|Florence FIR ZMS
USN|Ulsan|KR|61|XLF
HUV|Hudiksvall|SE|46
PEN|George Town|MY|42|ZJR
CZX|Changzhou|CN|24|CZV JCZ
BUF|Búfalo|US|1|Buffalo ZFZ ZXS
ACY|Atlantic City|US|1|JSL ZRA
HAR|Harrisburg|US|1|MDT ZUG
SRQ|Sarasota|US|1
VIX|Vitória|BR|12|Vitoria
GRR|Grand Rapids|US|8
SRG|Semarang|ID|23
PVR|Puerto Vallarta|MX|39
SXB|Estrasburgo|FR|6|Strasbourg XER XWG
RDM|Redmond|US|9
TAS|Taskent|UZ|176|Tashkent TVT
NGS|Nagasaki|JP|10|OMJ
NAG|Nagpur|IN|29
BLL|Billund|DK|66
GOI|Goa|IN|29|GOX
BDJ|Banjarmasin|ID|48
TER|Lajes|PT|154
MDL|Mandalay|MM|146|VBC
EUG|Eugene|US|9
RGI|Rangiroa|PF|30
PLM|Palembang|ID|23
MBJ|Bahía Montego|JM|177|Montego Bay
HFT|Hammerfest|NO|74
ITH|Ithaca|US|1
XPT|Preston|GB|2
SBW|Sibu|MY|91
FOK|Westhampton Beach|US|1
STS|Santa Rosa|US|9
ABE|Allentown|US|1
GSP|Greenville|US|1|GDC GMU SPA
ASE|Aspen|US|3
SQL|San Carlos|US|9
GYN|Goiânia|BR|12|Goiania
KUF|Samara|RU|178
FLN|Florianópolis|BR|12|Florianopolis
ISA|Mount Isa|AU|20
FYU|Fort Yukón|US|40|Fort Yukon
GRZ|Graz|AT|17|GGZ
BLE|Borlänge|SE|46|Borlaenge XJF XWF XYB
GLZ|Breda|NL|7|QRZ
UNK|Unalakleet|US|40
RUN|Les cocos|RE|179
SOU|Southampton|GB|2
PRI|Praslin Island|SC|156
DSM|Des Moines|US|0
HOI|Hao|PF|30
OWD|Norwood|US|1
BND|Bandar Abbás|IR|22|Bandar Abbas
MWZ|Mwanza|TZ|85
HBA|Hobart|AU|180
NTG|Nantong|CN|24|NTH NTK
HSV|Huntsville|US|0|HUA
TLL|Tallin|EE|181|Tallinn
BGW|Bagdad|IQ|182|Baghdad
MGQ|Mogadiscio|SO|183|Mogadishu
PTT|Pratt|US|0
DBO|Dubbo|AU|11
YXE|Saskatoon|CA|184
YYJ|Victoria|CA|36|YWH
LJG|Lijiang|CN|24
KSM|St. Mary's|US|84
GUM|Guam|GU|185|UAM
BAV|Baotou|CN|24
NHA|Nha Trang|VN|62|CXR
BHM|Birmingham|US|0
OOL|Costa Dorada|AU|20|Gold Coast GCQ
MCZ|Maceió|BR|186|Maceio
NRN|Weeze|DE|4
SCC|Prudhoe Bay|US|40
XQL|Lancaster|GB|2
SBN|South Bend|US|112
VLL|Valladolid|ES|21|XIV XJN
MSO|Missoula|US|3
KWJ|Gwangju|KR|61|XNJ
LGB|Long Beach|US|9
YYT|San Juan de Terranova|CA|187|St. John's
PSC|Pasco|US|9
DLA|Duala|CM|188|Douala
GCM|Grand Cayman|KY|189
PMK|Palm Island|AU|20
CEJ|Cuenca|ES|21
CHO|Charlottesville|US|1
RPR|Raipur|IN|29
SMO|Santa Mónica|US|9|Santa Monica
KER|Kermán|IR|22|Kerman
TLH|Tallahassee|US|1
FAO|Faro|PT|54|ZYF
SAP|San Pedro Sula|HN|190
LZO|Luzhou|CN|24
YZV|Sept-Îles|CA|19|Sept-Iles
MTP|Montauk|US|1
PAT|Patna|IN|29
APF|Naples|US|1
VPS|Fort Walton Beach|US|0|DSI
RAI|Praia|CV|191
VDS|Vadsø|NO|74|Vadso
YCU|Yuncheng|CN|24
ELP|El Paso|US|3|BIF
CLJ|Cluj-Napoca|RO|86
JRO|Kilimanjaro|TZ|85
PAE|Everett|US|9
CTG|Cartagena de Indias|CO|37|Cartagena
GOA|Génova|IT|41|Genoa GEP GPP
YTY|Yangzhou|CN|24|YZO
ZHA|Zhanjiang|CN|24
KHV|Jabárovsk|RU|111|Khabarovsk
KLN|Larsen Bay|US|40
KOZ|Ouzinkie|US|40
OLH|Old Harbor|US|40
TTY|Taunton|GB|2
VCS|Côn Sơn Island|VN|62|Con Son Island
ROV|Rostov del Don|RU|14|Rostov-on-Don
SGF|Springfield|US|0
OMS|Omsk|RU|192
YVQ|Norman Wells|CA|43
ORI|Port Lions|US|40
ASJ|Amami Ōshima|JP|10|Amami Oshima
ROA|Roanoke|US|1
YQB|Quebec|CA|19|BQC XFY XFZ XLJ
ROC|Rochester|US|1|ZTE
EMK|Emmonak|US|84
NAT|Natal|BR|141
UAK|Narsarsuaq|GL|100
SEU|Parque Nacional de Serengueti|TZ|85|Serengeti National Park
TBS|Tiflis|GE|193|Tbilisi
AVL|Asheville|US|1
PNS|Pensacola|US|0|NPA NUN
PLJ|Placencia|BZ|118
SVG|Stavanger|NO|74|ZWC
MYR|Myrtle Beach|US|1|CRE
LPL|Liverpool|GB|2|LXC LXL
ECP|Panama City|US|0|PAM
HDY|Hat Yai|TH|25
AUK|Alakanuk|US|84
NPE|Hastings|NZ|33
TRG|Tauranga|NZ|33
AUA|Aruba|AW|194|Aruba Island
DSA|Sheffield|GB|2|ZFG
RAK|Marrakech|MA|78|Marrakesh
ILI|Iliamna|US|40
BFL|Bakersfield|US|9
KZN|Kazán|RU|14|Kazan
MAF|Midland|US|0|MDD
DAD|Da Nang|VN|62
FYV|Fayetteville|US|0|SPZ XNA
FWA|Fort Wayne|US|112|SMD
DVO|Davao|PH|28
OBY|Ittoqqortoormiit|GL|195
SXP|Nunam Iqua|US|84
MMU|Morristown|US|1
TDD|Trinidad|BO|117
YIW|Yiwu|CN|24|YIU
MKY|Mackay|AU|20
GJT|Grand Junction|US|3
KHH|Kaohsiung|TW|69
LEX|Lexington|US|1|LSD
NAQ|Qaanaaq|GL|196
MRV|Mineralnye Vody|RU|14
AKU|Ciudad de Aksu|CN|24|Aqsu
HMA|Janty-Mansisk|RU|104|Khanty-Mansiysk
SIT|Sitka|US|88
LFT|Lafayette|US|0
HKD|Hakodate|JP|10
BBI|Bhubaneshwar|IN|29|Bhubaneswar
KOT|Kotlik|US|84
STX|Santa Cruz|VI|147|Saint Croix JCD SSB
HPB|Hooper Bay|US|84
ATW|Appleton|US|0
TUL|Tulsa|US|0|RVS
MAH|Menorca|ES|21|Minorca
NSN|Nelson|NZ|33
PVC|Provincetown|US|1
GSO|Greensboro|US|1
LYI|Linyi|CN|24
AOJ|Aomori|JP|10
KCL|Chignik|US|40|KBW KCG KCQ
SGU|Saint George|US|3
IZO|Izumo|JP|10
LBS|Labasa|FJ|77
CAE|Columbia|US|1|CUB MMT
BTU|Bintulu|MY|91|ZMK
BJR|Bahir Dar|ET|16
GOM|Goma|CD|197
USM|Ko Samui Island|TH|25
ZQN|Queenstown|NZ|33
BVY|Beverly|US|1
TGU|Tegucigalpa|HN|190|XPL
LKY|Lake Manyara|TZ|85
KLL|Levelock|US|40
KWL|Guilin|CN|24|GKW
YPX|Puvirnituq|CA|19
UDI|Uberlândia|BR|12|Uberlandia
LST|Launceston|AU|180
OUA|Uagadugú|BF|198|Ouagadougou
SKP|Skopje|MK|199
XXU|Hedemora|SE|46
MST|Maastricht|NL|7|ZYT
WWK|Wewak|PG|45
HHR|Hawthorne|US|9
MLI|Moline|US|0
ACE|Lanzarote|ES|139
HKN|Hoskins|PG|45
KOA|Kailua-Kona|US|70
PTP|Pointe-à-Pitre|GP|200|Pointe-a-Pitre
JJU|Qaqortoq|GL|100
HRE|Harare|ZW|201
SCM|Scammon Bay|US|84
YDF|Deer Lake|CA|187
BCT|Boca de Ratones|US|1|Boca Raton RRN
KUG|Kubin|AU|20
OPF|Opa-locka|US|1
PGK|Pangkalpinang|ID|23
ALY|Alejandría|EG|52|Alexandria HBE
SCE|State College|US|1
ABC|Albacete|ES|21|EEM XJJ
SLZ|São Luís|BR|141|Sao Luis
BJX|León de los Aldama|MX|39|Leon de los Aldama
MVD|Montevideo|UY|202|FMV VDT
MUR|Marudi|MY|91
TIA|Tirana|AL|203|TFA
MOU|Mountain Village|US|84
GNV|Gainesville|US|1
JPA|João Pessoa|BR|141|Joao Pessoa
NTL|Newcastle|AU|11|BEO PHJ
ATT|Atmautluak|US|84
IDA|Idaho Falls|US|145
POZ|Posnania|PL|57|Poznan RPZ
CNN|Cananor|IN|29|Kannur
MLA|Malta|MT|204|Republic of Malta
ORN|Orán|DZ|81|Oran TAF
RHO|Rodas|GR|53|Rhodes
FMO|Münster|DE|4|Muenster MKF ZPE
YAO|Yaundé|CM|188|Yaounde NSI
USX|St Austell|GB|2
LBU|Labuan|MY|91
CUL|Culiacán|MX|160|Culiacan
KIH|Kish Island|IR|22
TRV|Thiruvananthapuram|IN|29
CCJ|Kozhikode|IN|29
EVN|Ereván|AM|205|Yerevan
TIM|Tembagapura|ID|129
ADA|Adana|TR|5|UAB
DRO|Durango|US|3|AMK
HER|Heraklion|GR|53|Irakleion
ASB|Asjabad|TM|206|Ashgabat
TBZ|Tabriz|IR|22
HMO|Hermosillo|MX|207
SIR|Sion|CH|32|Sitten ZUF
PLW|Palu|ID|48
ATQ|Amritsar|IN|29
AVP|Scranton|US|1|WBW
PLH|Plymouth|GB|2|GWR
KNX|Kununurra|AU|35
MUA|Munda|SB|59
BAK|Bakú|AZ|208|Baku GYD SWZ ZXT
EBL|Erbil|IQ|182
EEK|Eek|US|84
MYJ|Matsuyama|JP|10
ENA|Kenai|US|40
CQM|Ciudad Real|ES|21|XJI
ACX|Xingyi|CN|24
DYG|Zhangjiajie|CN|24
SXR|Srinagar|IN|29
PAP|Puerto Príncipe|HT|209|Port-au-Prince
BME|Broome|AU|35
NEI|Terney|RU|111
FSD|Sioux Falls|US|0
WRO|Breslavia|PL|57|Wroclaw
HIJ|Hiroshima|JP|10|HIW
KGD|Kaliningrado|RU|210|Kaliningrad
BDS|Brindisi|IT|41|BQD
TNN|Tainan|TW|69
AAQ|Anapa|RU|14
LNS|Lancaster|US|1|ZRL
DUR|Durban|ZA|27|VIR
LOT|Romeoville|US|0
RIE|Rice Lake|US|0
ZYI|Zunyi|CN|24|WMT
HAH|Hahaya|KM|211
YVA|Moroni|KM|211|HAH
ADZ|San Andrés|CO|37|San Andres
XYP|Avesta|SE|46
DSN|Ordos|CN|24
NQT|Nottingham|GB|2|EMA XNM ZGB
YAB|Arctic Bay|CA|128
SOO|Söderhamn|SE|46|Soederhamn
DIR|Dire Dawa|ET|16
TKF|Truckee|US|9
PGD|Punta Gorda|US|1
PMR|Palmerston Norte|NZ|33|Palmerston North
AWZ|Ahvaz|IR|22
SCF|Scottsdale|US|13|ZSY
WDH|Windhoek|NA|212|ERS ZWH
ICT|Wichita|US|0|BEC CEA IAB
PSA|Pisa|IT|41|PCE
NUP|Nunapitchuk|US|84
LBV|Libreville|GA|213
HRG|Hurgada|EG|52|Hurghada
BMI|Bloomington|US|0
LBJ|Labuan Bajo|ID|48
KUK|Kasigluk|US|84
VNS|Benarés|IN|29|Varanasi
JAN|Jackson|US|0|HKS
DUD|Dunedin|NZ|33
KTW|Katowice|PL|57|ZFY
XNE|Newport|GB|2
THU|Pituffik|GL|196
CIT|Shymkent|KZ|110
ANU|Isla Antigua|AG|214|Antigua Island
HHH|Hilton Head|US|1
SDJ|Sendai|JP|10
AUQ|Atuona|PF|215
NRK|Norrköping|SE|46|Norrkoeping XYK
BTR|Baton Rouge|US|0
IGU|Foz de Iguazu|BR|12|Foz do Iguacu
ODS|Odesa|UA|90
OCE|Ocean City|US|1|SBY
SBY|Salisbury|US|1|OCE
NHV|Nuku Hiva Island|PF|215
YGK|Kingston|CA|19|XEG
GCN|Grand Canyon|US|13|FLG GCT VLE
BJV|Milas|TR|5|BXN
LGG|Lieja|BE|26|Liege XHN
LIH|Lihue|US|70|HPV
PMC|Puerto Montt|CL|47
SOC|Surakarta|ID|23
BIA|Bastia|FR|6
KMI|Miyazaki|JP|10
TZX|Trebisonda|TR|5|Trabzon
WXF|Watford|GB|2
SPU|Split|HR|163
PLZ|Puerto Elizabeth|ZA|27|Gqeberha
YPA|Prince Albert|CA|184
DGA|Dangriga|BZ|118
ROS|Rosario|AR|168
BHI|Bahía Blanca|AR|51|Bahia Blanca
JUB|Juba|SS|216
HPH|Haiphong|VN|25
KCZ|Kochi|JP|10
MKW|Manokwari|ID|129
PCW|Par|GB|2
MDZ|Mendoza|AR|217
RSH|Russian Mission|US|40
YXS|Prince George|CA|36|XDV
RAP|Rapid City|US|3|RCA
CJC|Calama|CL|47
PDG|Padang|ID|23
OCM|Brockman 4 Mine|AU|35
LIF|Lifou Island|NC|114
SCW|Syktyvkar|RU|14
VII|Vinh|VN|25
MTK|Makin Atoll|KI|76
CRD|Comodoro Rivadavia|AR|218
BDD|Badu Island|AU|20
PKU|Pekanbaru|ID|23
FCA|Kalispell|US|3
PIA|Peoria|US|0
FMM|Memmingen|DE|4
BGI|Bridgetown|BB|219
MOZ|Moorea|PF|30
YIH|Yichang|CN|24|WZE
MSC|Mesa|US|13|AZA ZBS
MIG|Mianyang|CN|24|BCJ
NLA|Ndola|ZM|162
YVC|La Ronge|CA|184
COS|Colorado Springs|US|3|AFF FCS
YNZ|Yancheng|CN|24|JYC
LLW|Lilongwe|MW|220
DZA|Dzaoudzi|YT|221
YKG|Kangirsuk|CA|19
CEK|Cheliábinsk|RU|104|Chelyabinsk
YIO|Pond Inlet|CA|96
KLU|Klagenfurt|AT|17|Klagenfurt am Woerthersee KGV
SCO|Aktau|KZ|222
GUR|Alotau|PG|45
KRS|Kristiansand|NO|74|XKR
CPX|Culebra|PR|82
QVL|Villach|AT|17
XRY|Jerez de la Frontera|ES|21|YJW
VAK|Chevak|US|84
AJA|Ajaccio|FR|6
YZG|Salluit|CA|19
BIS|Bismarck|US|0
NPL|Nueva Plymouth|NZ|33|New Plymouth
GCI|Guernesey|GG|223|Guernsey
CID|Cedar Rapids|US|0
KMJ|Kumamoto|JP|10
YWB|Kangiqsujuaq|CA|19
VTZ|Visakhapatnam|IN|29
ONG|Mornington Island|AU|20
STI|Santiago de los Caballeros|DO|148
BDO|Bandung|ID|23
BPS|Porto Seguro|BR|115
AJU|Aracaju|BR|186
VEE|Venetie|US|40
ANF|Antofagasta|CL|47
LOP|Praya|ID|48
KTS|Brevig Mission|US|84
GDX|Magadán|RU|224|Magadan
KWN|Quinhagak|US|40
MHG|Mannheim|DE|4|MHJ
YSF|Stony Rapids|CA|184
XFN|Xiangyang|CN|24|KLJ
TAL|Tanana|US|40
LWO|Leópolis|UA|90|Lviv
YRB|Resolute|CA|225
TIR|Tirupati|IN|29
HOR|Horta|PT|154
ERF|Érfurt|DE|4|Erfurt XIU
BBX|Blue Bell|US|1
HVN|New Haven|US|1|ZVE
MHT|Manchester|US|1
CHA|Chattanooga|US|1|QDK
YIK|Ivujivik|CA|19
IRA|Kirakira|SB|59
SOV|Seldovia|US|40
CNP|Jameson Land|GL|195
EDL|Eldoret|KE|34
BGA|Bucaramanga|CO|37
NPT|Newport|US|1
HNA|Hanamaki|JP|10
CJB|Coimbatore|IN|29
PIP|Pilot Point|US|40|UGB
OLX|Ol Kiombo|KE|34
KEU|Keekorok|KE|34
JER|Jersey|JE|226
HTI|Isla Hamilton|AU|227|Hamilton Island
CMA|Cunnamulla|AU|20
MAG|Madang|PG|45
ANA|Angama Mara|KE|34
YQC|Quaqtaq|CA|19
KNW|New Stuyahok|US|40
CGR|Campo Grande|BR|228
IXR|Ranchi|IN|29
WBB|Stebbins|US|84
KTJ|Kichwa Tembo|KE|34
GRJ|George|ZA|27
RAO|Ribeirão Preto|BR|12|Ribeirao Preto
KKA|Koyuk|US|40
SDL|Sundsvall|SE|46|XXZ XYZ
BID|Block Island|US|1
SKK|Shaktoolik|US|40
SHV|Shreveport|US|0|BAD DTN
SMK|St. Michael|US|84
MLL|Marshall|US|84
TVU|Taveuni|FJ|77
GAM|Gambell|US|84
KPO|Pohang|KR|61|XPB
CNC|Coconut Island|AU|20
DLM|Dalaman|TR|5
PQS|Pilot Station|US|84
BRE|Bremen|DE|4|DHC
PNH|Nom Pen|KH|229|Phnom Penh
XIC|Xichang|CN|24
XYX|Sala|SE|46
OSR|Ostrava|CZ|79|XJV
SVA|Savoonga|US|84
ELQ|Región de Al-Qasim|SA|60|Al-Qassim Region
YWK|Wabush|CA|151
NDJ|Yamena|TD|230|N'Djamena
ALF|Alta|NO|74
JHG|Yunjinghong|CN|24
SLH|Sola|VU|67
OKR|Yorke Island|AU|20
FNC|Madeira|PT|231|Funchal
FAR|Fargo|US|0
YRL|Red Lake|CA|93
MCY|Sunshine Coast|AU|20
NUI|Nuiqsut|US|40
GBE|Gaborone|BW|232
FDH|Friedrichshafen|DE|4
KVC|King Cove|US|84
KIN|Kingston|JM|177|KTP
THE|Teresina|BR|141
KEB|Nanwalek|US|40
YWJ|Deline|CA|43
UTH|Udon Thani|TH|25
LJU|Liubliana|SI|233|Ljubljana LJR
WMT|Maotai|CN|24
RNS|Rennes|FR|6|ZFJ
PLO|Port Lincoln|AU|72
GTF|Great Falls|US|3|GFA
MPL|Montpellier|FR|6|XPJ XPU
DBV|Dubrovnik|HR|163
HLZ|Hamilton|NZ|33
LAK|Aklavik|CA|43
AZD|Yazd|IR|22
BHO|Bhopal|IN|29
FUE|Fuerteventura|ES|139
DLU|Dali|CN|24
RHI|Rhinelander|US|0
PMA|Pemba Sur|TZ|85|Kusini Pemba
PRO|Perry|US|0
IQQ|Iquique|CL|47
YYH|Taloyoak|CA|234
MKQ|Merauke|ID|129
KKN|Kirkenes|NO|74
TVC|Traverse City|US|8
IXA|Agartala|IN|29
SVU|Savusavu|FJ|77
SSR|Isla de Pentecostés|VU|67|Pentecost Island LNE
NVT|Navegantes|BR|12
XUZ|Xuzhou|CN|24|XUK
EVV|Evansville|US|0
MYT|Myitkyina|MM|146
CCP|Concepción|CL|47|Concepcion
CUU|Chihuahua|MX|235
AXT|Akita|JP|10
BIK|Biak|ID|129
BGR|Bangor|US|1
JIJ|Jijiga|ET|16
ILM|Wilmington|US|1
GOP|Gorakhpur|IN|29
ACV|Arcata|US|9|EKA NLN
FRU|Biskek|KG|236|Bishkek BSZ
GAI|Gaithersburg|US|1
BEW|Beira|MZ|113
ASU|Asunción|PY|237|Asuncion
CDT|Castellón de la Plana|ES|21|Castello de la Plana CPJ
YBB|Kugaaruk|CA|234
KOW|Ganzhou|CN|24
KND|Kindu|CD|197
ROK|Rockhampton|AU|20
MQX|Mek'ele|ET|16
AMA|Amarillo|US|0|TDW
UIB|Quibdó|CO|37|Quibdo
TRZ|Tiruchirappalli|IN|29
BHY|Beihai|CN|24|FII
NIM|Niamey|NE|238
WXN|Wanzhou District|CN|24|WXB
NJC|Nizhnevártovsk|RU|104|Nizhnevartovsk
IXB|Bagdogra|IN|29
LBB|Lubbock|US|0|REE
HUZ|Huizhou|CN|24
UWC|Worcester|GB|2
TIP|Trípoli|LY|239|Tripoli MJI
QWU|Wurzburgo|DE|4|Wuerzburg
SJJ|Sarajevo|BA|240
QYH|Hengelo|NL|7
BWN|Bandar Seri Begawan|BN|241
YXU|London|CA|19|XDQ
CUK|Cayo Corker|BZ|118|Caye Caulker
RBY|Ruby|US|40
SDK|Sandakan|MY|91
MLM|Morelia|MX|39
TIH|Tikehau|PF|30
AGA|Agadir|MA|78
SLL|Salalá|OM|63|Salalah
TLA|Teller|US|84
BVI|Birdsville|AU|20
CHY|Isla de San Márcos|SB|59|Choiseul Island
AKV|Akulivik|CA|19
WLS|Wallis Island|WF|242
DMD|Doomadgee|AU|20
KRY|Karamay|CN|24|KYY
YNP|Natuashish|CA|151
UNG|Kiunga|PG|45
PTH|Port Heiden|US|40
TGT|Tanga|TZ|85
HYA|Hyannis|US|1
WWT|Newtok|US|84
MLB|Melbourne|US|1
MID|Mérida|MX|243|Merida
UYN|Yulinshi|CN|24|XNX
SZK|Skukuza|ZA|27
MAU|Maupiti|PF|30|MAI
OLB|Olbia|IT|41
BHE|Blenheim|NZ|33
PSM|Portsmouth|US|1
ITB|Itaituba|BR|244
KBV|Krabi|TH|25
MPH|Caticlan|PH|28
SRI|Samarinda|ID|48|AAP
CRW|Charleston|US|1
DLI|Da Lat|VN|62
LDB|Londrina|BR|12
SHG|Shungnak|US|40
TWC|Tumxuk|CN|24
QFB|Friburgo de Brisgovia|DE|4|Freiburg
YSB|Gran Sudbury|CA|19|Greater Sudbury XDY
KHG|Kasgar|CN|24|Kashgar
MZG|Penghu County|TW|69
YSO|Postville|CA|151
WRG|Wrangell|US|88
AGU|Aguascalientes|MX|39
KWK|Kwigillingok|US|84
PEI|Pereira|CO|37
WEH|Weihai|CN|24
SUF|Lamezia Terme|IT|41|LTZ
RDD|Redding|US|9|BZF
YXP|Pangnirtung|CA|96
LLA|Luleå|SE|46|Lulea
ILO|Iloilo|PH|28
LNY|Lanai City|US|70
COO|Cotonú|BJ|245|Cotonou
LPI|Linköping|SE|46|Linkoeping
FDF|Fort-de-France|MQ|246
CPR|Casper|US|3
IXD|Allahabad|IN|29|Prayagraj
HSN|Zhoushan|CN|24
AHB|Abha|SA|60
LWY|Lawas|MY|91
KQA|Akutan|US|40
DED|Dehradun|IN|29
GTZ|Grumeti River|TZ|85
ISG|Ishigaki|JP|10
NNY|Nanyang|CN|24
JIB|Yibuti|DJ|247|Djibouti
JHS|Sisimiut|GL|100
YVO|Val-d'Or|CA|19
NBX|Nabire|ID|129
KSF|Kassel|DE|4|KWQ
FNT|Flint|US|8
MFE|McAllen|US|0
YAM|Sault Ste. Marie|CA|19
GUW|Atyrau|KZ|248
KNH|Kinmen County|TW|69
ZHI|Grenchen|CH|32
LUG|Lugano|CH|32|QDL
LIR|Liberia|CR|131
CWL|Cardiff|GB|2|CFW
QYP|Apeldoorn|NL|7
LYG|Lianyungang|CN|24
RJA|Rajamahendravaram|IN|29
ABL|Ambler|US|40
OBU|Kobuk|US|40
ELH|Eleuthera Norte|BS|89|North Eleuthera District
WNR|Windorah|AU|20
WDS|Shiyan|CN|24|EJQ ZSP
VGA|Vijayawada|IN|29
XXO|Leksand|SE|46
YCD|Nanaimo|CA|36|ZNA
AKP|Anaktuvuk Pass|US|40
GLV|Golovin|US|84
AIN|Wainwright|US|40
ATK|Atqasuk|US|40
TAC|Tacloban|PH|28
HIA|Huai'an|CN|24
YKA|Kamloops|CA|36
OOK|Toksook Bay|US|84
WSN|South Naknek|US|40
RTB|Coxen Hole|HN|190
MMY|Isla Miyako|JP|10|Miyako Island SHI
YBP|Yibin|CN|24
ERI|Erie|US|1
PMV|Porlamar|VE|94
ELM|Elmira|US|1
XVC|Crewe|GB|2
YQG|Windsor|CA|19|XEC
MKP|Makemo|PF|30
ECN|Ercan|CY|169
IAO|Del Carmen, Surigao del Norte|PH|28
MOB|Mobile|US|0|BFM
SHX|Shageluk|US|40
IMF|Imphal|IN|29
NTN|Normanton|AU|20
REN|Oremburgo|RU|104|Orenburg
SWF|Newburgh|US|1
LZN|Nangan|TW|69
YCB|Cambridge Bay|CA|234
BLZ|Blantyre|MW|220
APC|Napa|US|9
TJA|Tarija|BO|117
IRP|Isiro|CD|197
KKH|Kongiganak|US|84
ILP|Île des Pins|NC|114|Ile des Pins
YMN|Makkovik|CA|151
LYH|Lynchburg|US|1
SRE|Sucre|BO|117
BRC|Bariloche|AR|249|San Carlos de Bariloche
TRI|Tri-Cities Regional TN/VA|US|1
BSD|Baoshan|CN|24
BBG|Butaritari Atoll|KI|76
LEB|Lebanon|US|1
MGA|Managua|NI|250
KVL|Kivalina|US|84
APL|Nampula|MZ|113
RMQ|Taichung|TW|69
YHO|Hopedale|CA|151
IXE|Mangalore|IN|29|Mangaluru
JEG|Aasiaat|GL|100
USU|Busuanga|PH|28
YXX|Abbotsford|CA|36
YHK|Gjoa Haven|CA|234
DHN|Dothan|US|0
CAX|Carlisle|GB|2|CXX
CEF|Chicopee|US|1
BUX|Bunia|CD|197
ASW|Asuán|EG|52|Aswan
CKY|Conakry|GN|251
LWB|Lewisburg|US|1
JTR|Santorini|GR|53|Fira
PKC|Petropávlovsk-Kamchatski|RU|252|Petropavlovsk-Kamchatsky
LME|Le Mans|FR|6|ZLN
RKD|Rockland|US|1
YAK|Yakutat|US|253
BEU|Bedourie|AU|20
SUN|Hailey|US|145|XUN
TRU|Trujillo|PE|49
KBR|Kota Bharu|MY|42
BLM|Belmar|US|1
GZT|Gaziantep|TR|5
SKN|Stokmarknes|NO|74
BKC|Buckland|US|40
DRG|Deering|US|84
IAN|Kiana|US|40
ORV|Noorvik|US|40
ELI|Elim|US|84
FRD|Friday Harbor|US|9|FBS
HTN|Ciudad de Jotán|CN|24|Gujangbagh
TLT|Tuluksak|US|40
DIB|Dibrugarh|IN|29
BEJ|Tanjung Redeb|ID|48
LNE|Lonorore|VU|67
HBX|Hubballi|IN|29
PNI|Pohnpei|FM|254|Pohnpei Island
SJP|São José do Rio Preto|BR|12|Sao Jose do Rio Preto
ARK|Arusha|TZ|85
OIT|Ōita|JP|10|Oita
NLF|Darnley Island|AU|20
BAX|Barnaúl|RU|255|Barnaul
ILG|Wilmington|US|1|ZWI
SLK|Saranac Lake|US|1
MMH|Mammoth Lakes|US|9
RNL|Rennell Island|SB|59
STV|Surat|IN|29
KGX|Grayling|US|40
QSZ|Shache|CN|24
SAF|Santa Fe|US|3|ZSH
ENE|Ende|ID|48
DLH|Duluth|US|0|SUW
BBN|Bario|MY|91
CGS|College Park|US|1
LNK|Lincoln|US|0
WMO|White Mountain|US|84
YGH|Fort Good Hope|CA|43
MQL|Mildura|AU|38
PEE|Perm|RU|104
WAA|Wales|US|84
YPH|Inukjuak|CA|19
TNK|Tununak|US|84
LYA|Luoyang|CN|24
YQM|Moncton|CA|256|XDP
LOD|Longana|VU|67
ALH|Albany|AU|35
VOG|Volgogrado|RU|257|Volgograd
RNN|Rønne|DK|66|Ronne
CGP|Chittagong|BD|103|Chattogram
SPI|Springfield|US|0
HCQ|Halls Creek|AU|35
CDW|Caldwell|US|1
WWD|Wildwood|US|1
VAR|Varna|BG|159
BEN|Bengasi|LY|239|Benghazi
GIC|Boigu|AU|45
MLU|Monroe|US|0
VER|Veracruz|MX|39
LGK|Kuah|MY|42
BQS|Blagovéshchensk|RU|68|Blagoveshchensk
YTQ|Tasiujaq|CA|19
LIT|Little Rock|US|0
CJS|Ciudad Juárez|MX|258|Ciudad Juarez
BTI|Barter Island|US|40
ART|Watertown|US|1
NKC|Nuakchot|MR|259|Nouakchott
KKC|Khon Kaen|TH|25
TKG|Bandar Lampung|ID|23
IXG|Belagavi|IN|29
CTJ|Caserta|IT|41
SRV|Stony River|US|40
FME|Fort Meade|US|1
WSG|Washington County|US|1
STM|Santarém|BR|244|Santarem
AEY|Akureyri|IS|106
SUA|Stuart|US|1
RAS|Rasht|IR|22
IAS|Iași|RO|86|Iasi
PQC|Phu Quoc|VN|62
FOG|Foggia|IT|41|FOI
NJF|Nayaf|IQ|182|Najaf
ASP|Alice Springs|AU|99|XHW
MCD|Mackinac Island|US|8
NUL|Nulato|US|40
SVJ|Svolvær|NO|74|Svolvaer
ABB|Asaba|NG|80
STC|Saint Cloud|US|0
VCA|Can Tho|VN|62
ZYM|Arnhem|NL|7|QAR
YSM|Fort Smith|CA|43
RTW|Sarátov|RU|260|Saratov GSV
FUT|Futuna Island|WF|242
BHR|Bharatpur|NP|64
QRO|Santiago de Querétaro|MX|39|Santiago de Queretaro
TWB|Toowoomba|AU|20|WTB
MJZ|Mirni|RU|68|Mirny
LNV|Londolovit|PG|45
CFO|Confresa|BR|95
SOG|Sogndal|NO|74
CYB|Cayman Brac Island|KY|189
EIS|Beef Island|VG|261
TOV|Tortola|VG|261|EIS RAD
BOH|Bournemouth|GB|2
PHO|Point Hope|US|84
WLK|Selawik|US|40
WTK|Noatak|US|84
TWU|Tawau|MY|91
LDU|Lahad Datu|MY|91
MGB|Mount Gambier|AU|72
BDQ|Vadodara|IN|29
KGS|Kos|GR|53
BWG|Bowling Green|US|0
FBM|Lubumbashi|CD|197
AEA|Abemama|KI|76
BWT|Burnie|AU|180
YUD|Umiujaq|CA|19
HLD|Hailar|CN|24
CVQ|Carnarvon|AU|35
HSL|Huslia|US|40
LCI|Laconia|US|1
RSU|Yeosu|KR|61|XEJ XYT
MRE|Maasai Mara Game Reserve|KE|34|ANA HKR KEU KTJ MDR OLG OLX OSJ
CFS|Coffs Harbour|AU|11
GDQ|Gondar|ET|16|Gonder
ZFN|Tulita|CA|43
AKS|Auki|SB|59
IXM|Madurai|IN|29
AKI|Akiak|US|40
SGO|Saint George|AU|20
GRO|Girona|ES|21|GIA
GRV|Grozni|RU|14|Grozny
ETZ|Metz|FR|6|ENC MZM XZI
LRE|Longreach|AU|20
CTL|Charleville|AU|20
UIH|Qui Nhon|VN|62
JRG|Jharsuguda|IN|29
MRB|Martinsburg|US|1
MQN|Mo i Rana|NO|74
DXR|Danbury|US|1
MYI|Murray Island|AU|20
KHQ|Kullorsuaq|GL|100
NSQ|Nuussuaq|GL|100
QOW|Owerri|NG|80
BZV|Brazzaville|CG|262
MUZ|Musoma|TZ|85
RST|Rochester|US|0
LDZ|Londolozi Private Game Reserve|ZA|27
SZZ|Szczecin|PL|57|ZFX
BTS|Bratislava|SK|263
ESD|Eastsound|US|9
HUI|Hué|VN|25|Hue
HRK|Jarkov|UA|90|Kharkiv
CGD|Changde|CN|24
LSC|La Serena|CL|47
LUW|Luwuk|ID|48
OAG|Orange|AU|11
GPT|Gulfport|US|0|BIX
SSH|Sharm el-Sheij|EG|52|Sharm el-Sheikh
VOZ|Voronezh|RU|14
ANV|Anvik|US|40
WST|Westerly|US|1
PSG|Petersburg|US|88
TKU|Turku|FI|50|XTZ
CFU|Corfú|GR|53|Corfu
INV|Inverness|GB|2|ZIV
GDU|Guadalajara|ES|21|GJB
IVC|Invercargill|NZ|33
GKA|Goroka|PG|45
CEC|Crescent City|US|9
JNG|Jining|CN|24
PZB|Pietermaritzburg|ZA|27
ANE|Angers|FR|6|QXG
BJF|Båtsfjord|NO|74|Batsfjord
MYD|Malindi|KE|34
KMQ|Komatsu|JP|10
BIR|Biratnagar|NP|64
YVM|Qikiqtarjuaq|CA|96
CAG|Cagliari|IT|41
GFL|Glens Falls|US|1
PNP|Popondetta|PG|45
EXT|Exeter|GB|2|EXS
CDV|Cordova|US|40|CKU
KSH|Kermanshah|IR|22
QEW|Leicester|GB|2
ROT|Rotorua|NZ|33
GRB|Green Bay|US|0
CUZ|Cuzco|PE|49|Cusco
LRV|Isla El Gran Roque|VE|94|Gran Roque Island
MXL|Mexicali|MX|73
GAJ|Yamagata|JP|10
NRA|Narrandera|AU|11
YHY|Hay River|CA|43
RLG|Rostock|DE|4|RTK
MNG|Maningrida|AU|99
NQN|Ciudad de Neuquén|AR|249|Neuquen
AXF|Alxa Left Banner|CN|24
MMA|Malmö|SE|46|Malmoe MMX XFP XFR
ORH|Worcester|US|1
BSR|Basora|IQ|182|Basrah
RBR|Río Branco|BR|264|Rio Branco
ABX|Albury|AU|11
MZT|Ciudad Mazatlán|MX|160|Mazatlan
LUV|Langgur|ID|129
TSR|Timisoara|RO|86
TWA|Twin Hills|US|40
KUH|Kushiro|JP|10
OZL|Órzola|ES|139|Orzola
LBE|Latrobe|US|1
SHH|Shishmaref|US|84
DAT|Datong|CN|24
KVG|Kavieng|PG|45
ENS|Enschede|NL|7|QYE
PCL|Pucallpa|PE|49
DAV|David|PA|31
ULP|Quilpie|AU|20
KDI|Kendari|ID|48
BHB|Bar Harbor|US|1
FKI|Kisangani|CD|197
KTB|Thorne Bay|US|71
MTM|Metlakatla|US|265
CGY|Cagayán de Oro|PH|28|Cagayan de Oro
GNS|Gunungsitoli|ID|23
YBX|Blanc-Sablon|CA|266
GOJ|Nizhni Nóvgorod|RU|14|Nizhniy Novgorod
MEH|Mehamn|NO|74
BLI|Bellingham|US|9
MMK|Múrmansk|RU|14|Murmansk
AIT|Aitutaki|CK|267
FSZ|Shizuoka|JP|10
SCN|Sarrebruck|DE|4|Saarbruecken QFZ SDA ZQW
EAU|Eau Claire|US|0
SLQ|Sleetmute|US|40
SDY|Sidney|US|3
OAX|Oaxaca de Juárez|MX|39|Oaxaca
MCX|Majachkalá|RU|14|Makhachkala
TCZ|Tengchong Xian|CN|24
JRT|Juruti|BR|244
MDQ|Mar del Plata|AR|51
TMW|Tamworth|AU|11
PMW|Palmas|BR|268
SWS|Swansea|GB|2|WSS
PPS|Puerto Princesa|PH|28
MTV|Mota Lava Island|VU|67
LKN|Leknes|NO|74
CIF|Chifeng|CN|24|AEQ
JMK|Miconos|GR|53|Mykonos
CAK|Akron|US|1|AKC
PVH|Porto Velho|BR|269
RRR|Raroia|PF|30
MVL|Stowe|US|1
PSO|Pasto|CO|37
EWB|New Bedford|US|1
PRB|El Paso de Robles|US|9|Paso Robles
AEX|Alexandria|US|0|ESF
PZE|Penzance|GB|2|PZC
SLU|Santa Lucía|LC|270|Saint Lucia Island UVF
SMR|Santa Marta|CO|37
LUA|Lukla|NP|64
KSU|Kristiansund|NO|74
RAR|Rarotonga|CK|267
PUF|Pau|FR|6
GIS|Gisborne|NZ|33
KKI|Akiachak|US|40
PKA|Napaskiak|US|40
PTU|Platinum|US|40
CLL|College Station|US|0
DEF|Dezful|IR|22
KPV|Perryville|US|40
BMV|Buon Ma Thuot|VN|62
GOV|Nhulunbuy|AU|99
HVG|Honningsvåg|NO|74|Honningsvag
NUX|Novyy Urengoy|RU|104
PEW|Peshawar|PK|109
MLN|Melilla|ES|271
KLO|Pueblo de Calivo|PH|28|Kalibo
MOT|Minot|US|0|MIB
KEK|Ekwok|US|40
KGK|Koliganek|US|40
KMO|Manokotak|US|40
MYQ|Mysuru|IN|29
BHQ|Broken Hill|AU|272
THD|Thanh Hoa|VN|25
TOG|Togiak|US|40
POL|Pemba|MZ|113
HTS|Huntington|US|1
TJQ|Tanjung Pandan|ID|23
RMA|Roma|AU|20
NWI|Norwich|GB|2
BUW|Baubau|ID|48
HYN|Huangyan|CN|24|TZT
SID|Sal|CV|191|Sal Island
ALZ|Alitak Bay|US|40
LZH|Liuzhou|CN|24|RLZ
CYF|Chefornak|US|84
KPN|Kipnuk|US|84
EVE|Harstad|NO|74|NVK
YDP|Nain|CA|151
BGM|Binghamton|US|1
MEE|La Roche|NC|114
UVE|Ouvéa|NC|114|Ouvea
PCI|Palencia|ES|21|PAI
TSJ|Tsushima|JP|10
FID|Fishers Island|US|1
LSE|La Crosse|US|0
TMR|Tamanrasset|DZ|81|Tamanghasset
CCV|Craig Cove|VU|67
XAI|Xinyang|CN|24|XYW
CCR|Concord|US|9
BQB|Busselton|AU|35
RNW|Ringwood|GB|2
PHE|Port Hedland|AU|35
GRI|Grand Island|US|0
QLP|La Spezia|IT|41
FIZ|Fitzroy Crossing|AU|35
LFI|Hampton|US|1|PHF ZWB ZWW
PHF|Newport News|US|1|ZWB ZWW
ZWB|Williamsburg|US|1|PHF
TAK|Takamatsu|JP|10
LCE|La Ceiba|HN|190
CTN|Cooktown|AU|20
OXC|Oxford|US|1
AAL|Aalborg|DK|66|ZTG
TET|Tete|MZ|113
ARH|Arcángel|RU|14|Arkhangel'sk VKV
HCR|Holy Cross|US|40
KLG|Kalskag|US|40
PGA|Page|US|13
UUD|Ulán-Udé|RU|130|Ulan-Ude
ZFD|Fond-du-Lac|CA|184
RGL|Río Gallegos|AR|273|Rio Gallegos
TPS|Trapani|IT|41
RUS|Marau|SB|59
CUR|País de Curazao|CW|274|Country of Curacao
JUZ|Quzhou|CN|24
VAW|Vardø|NO|74|Vardo
EDA|Edna Bay|US|71
BKW|Beckley|US|1
KBC|Birch Creek|US|40
FUJ|Fukuechō|JP|10|Fukuecho
LYB|Pequeña Caimán|KY|189|Little Cayman
LVI|Livingstone|ZM|162
YPJ|Aupaluk|CA|19
EWN|New Bern|US|1
OKJ|Okayama|JP|10
HTA|Chitá|RU|275|Chita
REL|Trelew|AR|218
JGS|Ji’an|CN|24|Ji'an
LEN|León|ES|21|Leon EEU LZB
PNR|Pointe-Noire|CG|262
IBE|Ibagué|CO|37|Ibague
ZAM|Zamboanga|PH|28
YBK|Baker Lake|CA|128
YEK|Arviat|CA|128
YRG|Rigolet|CA|151
ZEU|Gotinga|DE|4|Goettingen
BZO|Bolzano|IT|41|BZQ ZBN
AZO|Kalamazoo|US|8|BTL
RCM|Richmond|AU|20
KUM|Yaku-shima|JP|10
NAO|Nanchong|CN|24
UPK|Upernavik Kujalleq|GL|100
AAK|Aranuka Island|KI|76
KUC|Kuria|KI|76
BDB|Bundaberg|AU|20
SUX|Sioux City|US|0
LAU|Lamu|KE|34
EPR|Esperance|AU|35
MKM|Mukah|MY|91
PLN|Pellston|US|8
CMI|Champaign|US|0
CIZ|Coari|BR|101|RPU
YLE|Whatì|CA|43|Whati
VAN|Van|TR|5
AJN|Ouani|KM|211
DIY|Diyarbakır|TR|5|Diyarbakir
PUQ|Punta Arenas|CL|276
TKN|Tokuno Shima|JP|10
TOL|Toledo|US|1|TDZ
TLI|Toli-Toli|ID|48
NDG|Qiqihar|CN|24
FAV|Fakarava|PF|30
DGT|Dumaguete|PH|28
KMS|Kumasi|GH|134
CLP|Clarks Point|US|40
TEX|Telluride|US|3|ZTL
YFC|Fredericton|CA|256
HMI|Hami|CN|24
ISU|Solimania|IQ|182|Sulaymaniyah
NRR|Ceiba|PR|82
GST|Gustavus|US|71|BQV
EGO|Bélgorod|RU|14|Belgorod
GFF|Griffith|AU|11
XAP|Chapecó|BR|12|Chapeco
PGV|Greenville|US|1
GGT|George Town|BS|89
NOT|Novato|US|9
AGS|Augusta|US|1|DNL
UBP|Ubon Ratchathani|TH|25
AXR|Arutua|PF|30
MAR|Maracaibo|VE|94
LMN|Limbang|MY|91
CZL|Constantina|DZ|81|Constantine
QPA|Padua|IT|41
BHH|Bīshah|SA|60|Bishah
VVC|Villavicencio|CO|37
TKK|Weno|FM|277
HNS|Haines|US|71
BDR|Bridgeport|US|1
WGA|Wagga Wagga|AU|11
GTE|Groote Eylandt|AU|99
HNY|Hengyang|CN|24|HBP
GGB|Água Boa|BR|95|Agua Boa
PSF|Pittsfield|US|1
DPO|Devonport|AU|180
HLN|Helena|US|3
GDT|Isla Gran Turca|TC|174|Grand Turk
EGE|Eagle|US|3|QBF ZBV
LWS|Lewiston|US|9
KNS|Isla King|AU|180|King Island
MEO|Manteo|US|1
SLP|San Luis Potosí|MX|102|San Luis Potosi
SCQ|Santiago de Compostela|ES|21|JBU SCJ
RDV|Red Devil|US|40
MIM|Merimbula|AU|11
LAP|La Paz|MX|160
PKN|Pangkalanbuun|ID|173
CEI|Chiang Rai|TH|25
ORK|Cork|IE|75
BQL|Boulia|AU|20
JNN|Nanortalik|GL|100
MHK|Manhattan|US|0
LFQ|Linfen|CN|24
PQQ|Port Macquarie|AU|11
IOS|Ilhéus|BR|115|Ilheus
YCY|Clyde River|CA|96
TUF|Tours|FR|6|XJT XSH
SGY|Skagway|US|71
UTT|Mthatha|ZA|27
GON|Groton|US|1|ZGD
IUI|Innarsuit Settlement|GL|100
TQA|Tasiusaq|GL|100
KWA|Kwajalein Island|MH|278
XTG|Thargomindah|AU|20
RHE|Reims|FR|6|XIZ
PRN|Priština|XK|142|Pristina PRT
RIZ|Rizhao|CN|24
BAQ|Barranquilla|CO|37
ABF|Abaiang Atoll|KI|76
MNT|Minto|US|40
MTH|Marathon|US|1
MYA|Moruya|AU|11
URT|Surat Thani|TH|25
IMP|Imperatriz|BR|141
GEO|Georgetown|GY|279|OGL
BES|Brest|FR|6
POU|Poughkeepsie|US|1
WVI|Watsonville|US|9
TMT|Porto Trombetas|BR|244
SBS|Steamboat Springs|US|3
YXC|Cranbrook|CA|43
ENY|Yan’an|CN|24|Yan'an
FRO|Florø|NO|74|Floro
LPK|Lípetsk|RU|14|Lipetsk
OSS|Osh|KG|236
PND|Punta Gorda|BZ|118
HGA|Hargeisa|SO|183|Hargeysa
IXJ|Jammu|IN|29
SCZ|Nendö Island|SB|59|Nendoe Island
SYM|Pu'er|CN|24
TPH|Tonopah|US|9|XSD
YIF|Pakuashipi|CA|266
GED|Georgetown|US|1
TVL|South Lake Tahoe|US|9
TXN|Huangshan|CN|24
PCT|Princeton|US|1|ZTJ
AET|Allakaket|US|40
BXU|Butuan|PH|28
TUB|Tubuai|PF|30
IPA|Ipota|VU|67
AUO|Auburn|US|0
LKP|Lake Placid|US|1
BWA|Bairihawa|NP|64
SEG|Selinsgrove|US|1
NVA|Neiva|CO|37
BUA|Buka Island|PG|280
PVU|Provo|US|3
SBR|Saibai Island|AU|45
GWL|Gwalior|IN|29
ELS|East London|ZA|27
PKY|Palangkaraya|ID|173
ZZO|Zonalnoye|RU|144
STG|Saint George Island|US|281
COU|Columbia|US|0
MCE|Merced|US|9|MER
LEI|Almería|ES|21|Almeria AMR AQL
GZP|Gazipaşa|TR|5|Gazipasa
KHX|Kihihi|UG|107
GNU|Goodnews Bay|US|40
KWT|Kwethluk|US|40
WNA|Napakiak|US|40
WTL|Tuntutuliak|US|84
HCC|Hudson|US|1
JCK|Julia Creek|AU|20
KWP|West Point Village|US|40
YGT|Igloolik|CA|96
JIA|Juína|BR|95|Juina
XMY|Yam Island|AU|227
BNN|Brønnøysund|NO|74|Bronnoysund
MME|Durham|GB|2|XVU
EYP|Yopal|CO|37
MGW|Morgantown|US|1
OWB|Owensboro|US|0
RUT|Rutland|US|1
GRX|Granada|ES|21|GBX YJG
YTE|Kinngait|CA|96
YSG|Łutselk'e|CA|43|Lutselk'e
TUU|Tabuk|SA|60
YNB|Yanbu|SA|60
ANX|Andenes|NO|74
YIC|Yichun|CN|24
HIS|Hayman Island|AU|227
ZCO|Temuco|CL|47|PZS
YNL|Points North|CA|184|Points North Landing Airport
TNG|Tánger|MA|78|Tangier
KIJ|Niigata|JP|10
KPR|Port William|US|40
SEK|Srednekolimsk|RU|224|Srednekolymsk
DNH|Dunhuang|CN|24
HVB|Hervey Bay|AU|20
KTA|Karratha|AU|35
UTN|Upington|ZA|27
BTP|Butler|US|1
PRC|Prescott|US|13
EGM|Seghe|SB|59
MTS|Manzini|SZ|282|SHO
SDX|Sedona|US|13
CSG|Columbus|US|1|LSF
THQ|Tianshui|CN|24
DJE|Houmt Souk|TN|116
PNL|Pantelaria|IT|41|Pantelleria
SRK|Siorapaluk|GL|100
YGW|Kuujjuarapik|CA|19
AUW|Wausau|US|0|CWA
UBB|Mabuiag Island|AU|20
GDZ|Gelendzhik|RU|14
MSJ|Misawa|JP|10
EGS|Egilsstaðir|IS|106|Egilsstadir
RUR|Rurutu|PF|30
VNX|Vilankulo|MZ|113
GIZ|Jizán|SA|60|Jizan
BJM|Buyumbura|BI|283|Bujumbura
ISN|Williston|US|0|XWA
GND|Granada|GD|284|Grenada
KKJ|Kitakyūshū|JP|10|Kitakyushu
WMX|Wamena|ID|129
SYU|Sue Islet|AU|227
MOC|Montes Claros|BR|12
FLS|Isla Flinders|AU|180|Flinders Island
FUO|Foshan|CN|24|DLD FSA ZCP
SVR|Savissivik|GL|196
MWA|Marion|US|0
FSC|Figari|FR|6
PIS|Poitiers|FR|6|XOP
PGU|Bandar-e ‘Asalūyah|IR|22|Bandar-e 'Asaluyah
BNY|Bellona Island|SB|59
YCK|Colville Lake|CA|43
ALW|Walla Walla|US|9
YUX|Sanirajak|CA|96
ASR|Kayseri|TR|5
MGF|Maringá|BR|12|Maringa
NME|Nightmute|US|84
TIF|Taif|SA|60|Ta'if
ROW|Roswell|US|3
SLA|Ciudad de Salta|AR|249|Salta
TKJ|Tok|US|40
FGU|Fangatau Atoll|PF|30
DIG|Prefectura autónoma tibetana de Dêqên|CN|24|Deqen Tibetan Autonomous Prefecture
XMH|Manihi Atoll|PF|30
SQA|Santa Ynez|US|9
LXR|Lúxor|EG|52|Luxor
BVG|Berlevåg|NO|74|Berlevag
TOF|Tomsk|RU|285
JNS|Narsaq|GL|100
JLR|Jabalpur|IN|29
YAY|St. Anthony|CA|187
SPC|La Palma|ES|139|Santa Cruz de la Palma
YQR|Regina|CA|184
BDY|Bandon|US|9
MAJ|Majuro|MH|286
YDA|Dawson City|CA|287
XGR|Kangiqsualujjuaq|CA|19
HAS|Hail|SA|60|Ha'il
GGR|Garoowe|SO|183
MXH|Moro|PG|45
MCG|McGrath|US|40
IAG|Niagara Falls|US|1
IYK|Inyokern|US|9
NYK|Nanyuki|KE|34
UAS|Samburu Game Reserve|KE|34
FLO|Florence|US|1
OUN|Norman|US|0
WNC|Winchester|GB|2
NUF|Hatton|LK|83
DAB|Daytona Beach|US|1
USH|Ushuaia|AR|288
MJF|Mosjøen|NO|74|Mosjoen
MWX|Muan|KR|61
AAN|Al Ain City|AE|15|ZVH
BFJ|Bijie|CN|24
MNK|Maiana Island|KI|76
MZK|Marakei Atoll|KI|76
NON|Nonouti|KI|76
MGM|Montgomery|US|0|MXF
ABT|Al Bahah|SA|60
GLH|Greenville|US|0
TBG|Tabubil|PG|45
MOF|Maumere|ID|48
EGV|Eagle River|US|0
CUC|Cúcuta|CO|37|Cucuta
MUX|Multan|PK|109
MHH|Marsh Harbour|BS|89
YPM|Pikangikum|CA|93
BPL|Bole|CN|24
JLN|Joplin|US|0
KYU|Koyukuk|US|40
AOO|Martinsburg|US|1
PNA|Pamplona|ES|21|EEP
PBU|Putao|MM|146
PBH|Paro|BT|289
SMQ|Sampit|ID|173
AKY|Sittwe|MM|146
TVY|Dawei|MM|146
LUM|Mangshi|CN|24
SRY|Sarí|IR|22|Sari
ADT|Ada|US|0
RME|Rome|US|1
KRW|Krasnovodsk|TM|206|Tuerkmenbasy
YNJ|Yanji|CN|24
PNZ|Petrolina|BR|65
RDP|Durgapur|IN|29
LPY|Le Puy-en-Velay|FR|6
OND|Ondangwa|NA|212
YZT|Port Hardy|CA|36
DAX|Dazhou|CN|24|DZH
OTH|North Bend|US|9
YGJ|Yonago|JP|10
MAB|Marabá|BR|125|Maraba
ZSJ|Sandy Lake|CA|93
KKX|Kikai Chō|JP|10|Kikai Cho
ZRK|Rockford|US|0|RFD
HWD|Hayward|US|9
VFA|Victoria Falls|ZW|201
MSV|Monticello|US|1
GBT|Gorgān|IR|22|Gorgan
CEE|Cherepovéts|RU|14|Cherepovets
VUP|Valledupar|CO|37
HAO|Hamilton|US|1
LYC|Lycksele|SE|46
DBR|Bihar|IN|29|State of Bihar
BMU|Bima|ID|48
JOI|Joinville|BR|12
ERZ|Erzurum|TR|5
MLH|Mulhouse|FR|6|EAP
MSU|Maseru|LS|290
YIN|Yining|CN|24
MKG|Muskegon|US|8
SRH|Sarh|TD|230
LRD|Laredo|US|0
ABA|Abakán|RU|166|Abakan
PEX|Pechora|RU|14
AUG|Augusta|US|1
OKE|Okinoerabujima Island|JP|10
SCH|Schenectady|US|1|ZTD
JMS|Jamestown|US|0
MOL|Molde|NO|74
ISK|Nashik|IN|29
SLE|Salem|US|9
HUS|Hughes|US|40
KRF|Kramfors|SE|46
UES|Waukesha|US|0
HNH|Hoonah|US|71
DEC|Decatur|US|0
QUL|Ulm|DE|4
SFZ|Pawtucket|US|1
RES|Ciudad de Resistencia|AR|168|Resistencia
DAU|Daru|PG|45
PEM|Puerto Maldonado|PE|49
SSG|Ciudad de Malabo|GQ|291|Malabo
QSR|Salerno|IT|41|ISR
GET|Geraldton|AU|35
PIX|Ilha do Pico|PT|154
KAN|Kano|NG|80
EYK|Beloyarskiy|RU|104
IOM|Isle of Man|IM|292
REG|Regio de Calabria|IT|41|Reggio Calabria RCC
MXX|Mora|SE|46
AND|Anderson|US|1
KMY|Moser Bay|US|40
NCO|North Kingstown|US|1
YYA|Yueyang|CN|24|YUG
TRK|Tarakan|ID|48
HOT|Hot Springs|US|0
KTG|Ketapang|ID|173
WGE|Walgett|AU|11
ZNE|Newman|AU|35
SYY|Stornoway|GB|2
LXS|Lemnos|GR|53
HTY|Provincia de Hatay|TR|5|Hatay
MLW|Monrovia|LR|293|ROB
VDC|Vitória da Conquista|BR|115|Vitoria da Conquista
MIS|Misima Island|PG|45
WGO|Winchester|US|1
BTJ|Banda Aceh|ID|23
PUU|Puerto Asís|CO|37|Puerto Asis
LDJ|Linden|US|1
LOK|Lodwar|KE|34
BOC|Bocas del Toro|PA|31
ZTH|Zakynthos|GR|53
POC|La Verne|US|9
RYL|Lower Zambezi National Park|ZM|162|JEK
HOV|Ørsta|NO|74|Orsta
KOI|Kirkwall|GB|2
AVX|Isla Santa Catalina|US|9|Santa Catalina Island
LSA|Losuia|PG|45
SLY|Salejard|RU|104|Salekhard
AAT|Jinshanlu|CN|24
ADU|Ardabīl|IR|22|Ardabil
PBG|Plattsburgh|US|1
SHD|Shenandoah|US|1
YXJ|Fort St. John|CA|294
GOU|Garoua|CM|188
TCQ|Tacna|PE|49
GHB|Governor's Harbour District (historical)|BS|89
SHF|Shihezi|CN|24
FLW|Santa Cruz das Flores|PT|154
AKX|Aktobe|KZ|295
MUB|Maun|BW|232
SSJ|Sandnessjøen|NO|74|Sandnessjoen
CKD|Crooked Creek|US|40
ZGS|La Romaine|CA|266
MQT|Marquette|US|8
AJR|Arvidsjaur|SE|46
CEN|Ciudad Obregón|MX|207|Ciudad Obregon
BLV|Belleville|US|0
KTT|Kittilä|FI|50|Kittilae
MBQ|Mbarara|UG|107
ENH|Enshi|CN|24|EWV
UTP|U-Tapao|TH|25
WRZ|Weerawila|LK|83
CIK|Chalkyitsik|US|40
ANP|Annapolis|US|1
WLP|West Angelas Mine|AU|35
HGD|Hughenden|AU|20
CSY|Cheboksary|RU|14
UET|Quetta|PK|109
ZAH|Zahedán|IR|22|Zahedan
YTS|Timmins|CA|19
NOS|Nosy Be|MG|119
BMG|Bloomington|US|112
KEJ|Kémerovo|RU|296|Kemerovo
NSK|Alykel|RU|166
UKY|Kioto|JP|10|Kyoto
JGN|Jiayuguan|CN|24
XGZ|Bregenz|AT|17
TGO|Tongliao|CN|24
INT|Winston-Salem|US|1
PUW|Pullman|US|9
GYS|Guangyuan|CN|24
RRG|Rodrigues|MU|164|Rodrigues Island
AES|Ålesund|NO|74|Alesund
YSJ|Saint John|CA|256
CKB|Clarksburg|US|1
TWF|Twin Falls|US|145
BOJ|Burgas|BG|159
FNA|Freetown|SL|297|HGS JMY
CXB|Cox’s Bāzār|BD|103|Cox's Bazar
FAY|Fayetteville|US|1|POB
KSA|Kosrae|FM|298|Kosrae Island
TGZ|Tuxtla Gutiérrez|MX|243|Tuxtla
IRC|Circle|US|40
RMP|Rampart|US|40
WBQ|Beaver|US|40
DQA|Daqing|CN|24|DAQ
PBC|Puebla de Zaragoza|MX|39|Puebla
PYM|Plymouth|US|1
ULB|Ulei|VU|67
KET|Kengtung|MM|146
ASH|Nashua|US|1
BDG|Blanding|US|3
TUC|San Miguel de Tucumán|AR|299|San Miguel de Tucuman
YQQ|Comox|CA|36
HHZ|Hikueru|PF|30
ASF|Astracán|RU|300|Astrakhan
YBI|Black Tickle|CA|187
PTG|Polokwane|ZA|27
LPQ|Luang Prabang|LA|149
RCB|Richards Bay|ZA|27
HFS|Hagfors|SE|46
SMX|Santa María|US|9|Santa Maria
AHN|Athens|US|1
WLH|Walaha|VU|67
CON|Concord|US|1
BCD|Bacólod|PH|28|Bacolod City
TZL|Tuzla|BA|240
FTE|Calafate|AR|273|El Calafate
ZGU|Gaua Island|VU|67
PFO|Pafos|CY|169|Paphos
LAN|Lansing|US|8
CPV|Campina Grande|BR|141
ORX|Oriximiná|BR|244|Oriximina
KNK|Kokhanok|US|40
PTA|Port Alsworth|US|40
OSY|Namsos|NO|74
FUG|Fuyang|CN|24
KGI|Kalgoorlie|AU|35
GTO|Gorontalo|ID|48
BUC|Burketown|AU|20
BDP|Bhadrapur|NP|64
JKR|Janakpur|NP|64
KEP|Nepalgunj|NP|64
SIF|Simarā|NP|64|Simara
MTJ|Montrose|US|3
AOK|Karpathos|GR|53
HDG|Handan|CN|24
PHC|Port Harcourt|NG|80|PHG
TSF|Treviso|IT|41
MMG|Mount Magnet|AU|35
MZV|Gunung Mulu National Park|MY|91
PLX|Semey|KZ|110
TMC|Tambolaka|ID|48
WVL|Waterville|US|1
CGI|Cape Girardeau|US|0
KQH|Ajmer|IN|29
GUC|Gunnison|US|3
DUJ|DuBois|US|1
IDI|Indiana|US|1
HII|Lake Havasu City|US|13
VAI|Vanimo|PG|45
TCT|Takotna|US|40
WGP|Waingapu|ID|48
BCO|Baco|ET|16
KWM|Kowanyama|AU|20
KIM|Kimberley|ZA|27
LOZ|London|US|1
MXZ|Meizhou|CN|24
ZIA|Zhukovsky|RU|14
ZUM|Churchill Falls|CA|151
KSE|Kasese|UG|107
BBK|Kasane|BW|232
IVL|Ivalo|FI|50
TKS|Tokushima|JP|10
CHQ|La Canea|GR|53|Chania
ARC|Arctic Village|US|40
TIV|Tivat|ME|301
VIS|Visalia|US|9
AWA|Awasa|ET|16
OSD|Östersund|SE|46|OEstersund
ASS|Arathusa Safari Lodge|ZA|27
NHZ|Brunswick|US|1
KFP|False Pass|US|40
IXZ|Port Blair|IN|29
BYP|Barimunya|AU|35
FKS|Fukushima|JP|10
KKE|Kerikeri|NZ|33
ZAT|Zhaotong|CN|24
AXM|Armenia|CO|37
CIJ|Cobija|BO|117
EAT|Wenatchee|US|9
BTT|Bettles|US|40
BTW|Batu Licin|ID|48
CDZ|Cádiz|ES|21|Cadiz
AUU|Aurukun|AU|20
KUT|Kutaisi|GE|193
AHE|Ahé Atoll|PF|30|Ahe Atoll
NYM|Nadym|RU|104
MKT|Mankato|US|0
ITO|Hilo|US|70
SNP|Saint Paul Island|US|281
BJL|Banjul|GM|302
JVI|Manville|US|1
DSE|Kombolcha|ET|16
WYA|Whyalla|AU|72
WSH|Shirley|US|1
SFM|Sanford|US|1
JDZ|Jingdezhen|CN|24
POG|Port-Gentil|GA|213
BUS|Batum|GE|193|Batumi
BUZ|Bushehr|IR|22
MCN|Macon|US|1|MAC QMP WRB
RVK|Rørvik|NO|74|Rorvik
CMX|Hancock|US|8
YQK|Kenora|CA|93
KEM|Kemi|FI|50
CJF|Coondewanna Mine|AU|35
NOZ|Novokuznetsk|RU|296
LGP|Legaspi|PH|28
PIZ|Point Lay|US|84
PKB|Parkersburg|US|1
YYF|Penticton|CA|36
ARB|Ann Arbor|US|8
LDH|Lord Howe Island|AU|303
WYS|West Yellowstone|US|3
RZE|Rzeszów|PL|57|Rzeszow
FAC|Faaite|PF|30
BSH|Brighton|GB|2|ESH
JST|Johnstown|US|1
YCO|Kugluktuk|CA|234
NDB|Nuadibú|MR|259|Nouadhibou
NOJ|Noyabrsk|RU|104
YKM|Yakima|US|9|FCT
YPW|Powell River|CA|36|WPL
DMU|Dimāpur|IN|29|Dimapur
CAC|Cascavel|BR|12
MSS|Massena|US|1
LAF|Lafayette|US|112
MIE|Muncie|US|112
BIH|Bishop|US|9
EMT|El Monte|US|9
REA|Atoll Reao|PF|30
FEZ|Fez|MA|78|Fes
FRS|Flores|GT|135
RAE|Arar|SA|60
AQG|Anqing|CN|24
DEX|Kabupaten Yahukimo|ID|129
ARI|Arica|CL|47
APV|Apple Valley|US|9
SBD|San Bernardino|US|9
OOD|Gudai-Darri Airstrip|AU|35
BRO|Brownsville|US|0
VRB|Vero Beach|US|1
ZWL|Wollaston Lake|CA|184
MZL|Manizales|CO|37
HSG|Saga|JP|10
VCV|Victorville|US|9
HLG|Wheeling|US|1
KXU|Katiu|PF|30
IOW|Iowa City|US|0
IXU|Aurangabad|IN|29
TAG|Bohol|PH|28
CTW|Cottonwood|US|13
CBG|Cambridge|GB|2
LMP|Lampedusa|IT|41
APO|Apartadó|CO|37|Apartado
YAG|Fort Frances|CA|93
ABD|Abadán|IR|22|Abadan
CWI|Clinton|US|0
TSP|Tehachapi|US|9
LVK|Livermore|US|9
KAL|Kaltag|US|40
AWD|Aniwa Island|VU|67
FTA|Futuna|VU|67
FUL|Fullerton|US|9
AYP|Ayacucho|PE|49
WRE|Whangarei|NZ|33
MZR|Mazār-e Šarīf|AF|133|Mazar-e Sharif
HGR|Hagerstown|US|1
AKK|Akhiok|US|40
KOY|Olga Bay|US|40
GIL|Gilgit|PK|109
DVL|Devils Lake|US|0
TRS|Trieste|IT|41|TXB
BDA|Bermudas|BM|304|Bermuda
YXY|Whitehorse|CA|305
SAG|Shirdi|IN|29
PPB|Presidente Prudente|BR|12
WNH|Wenshan City|CN|24
IWK|Iwakuni|JP|10
FHZ|Fakahina|PF|30|Fakahina Atoll
LCH|Lake Charles|US|0|CWF
ETL|Svetlaya|RU|111
GRW|Isla Graciosa|PT|154|Ilha Graciosa
LKL|Lakselv|NO|74
LNJ|Lincang|CN|24
FRE|Fera Island|SB|59
LYP|Faisalabad|PK|109
NKI|Naukati Bay|US|71
YGZ|Grise Fiord|CA|96
ABM|Bamaga|AU|20
TMP|Tampere|FI|50|XTP
PBJ|Paama Island|VU|67
MMB|Ozora|JP|10
KXN|Kendal|GB|2
VHZ|Vahitahi Atoll|PF|30
LXG|Luang Namtha|LA|149
DOY|Dongying|CN|24
GCK|Garden City|US|0
PAH|Paducah|US|0
TRR|Trincomalee|LK|83|THW
BWX|Banyuwangi|ID|23
KYK|Karluk|US|40
KZB|Zachar Bay|US|40
UGI|Uganik Island|US|40
YUT|Naujaat|CA|128
ARM|Armidale|AU|11
YOC|Old Crow|CA|305
TVS|Tangshan|CN|24
JDH|Jodhpur|IN|29
MBS|Saginaw|US|8
SKD|Samarkanda|UZ|306|Samarkand
ZCL|Zacatecas|MX|39
GCC|Gillette|US|3
SHR|Sheridan|US|3
YNG|Youngstown|US|1
RGS|Burgos|ES|21|UGR XJU
NIB|Nikolai|US|40
VAM|Maamingili Island|MV|124
KJI|Burqin|CN|24
OLE|Olean|US|1
PXU|Pleiku|VN|62
TCL|Tuscaloosa|US|0
VAO|Suavanao|SB|59
CNY|Moab|US|3
SDZ|Shetland Islands|GB|2|LSI LWK SCS
GLT|Gladstone|AU|20
PTK|Pontiac|US|8
MLG|Malang|ID|23
CDC|Cedar City|US|3
BFN|Bloemfontein|ZA|27
FOD|Fort Dodge|US|0
MCW|Mason City|US|0
JKH|Quíos|GR|53|Chios
SYB|Seal Bay|US|40
BFD|Bradford|US|1
BEH|Benton Harbor|US|8
ENW|Kenosha|US|0
GBG|Galesburg|US|0
HLM|Holland|US|8
IKK|Kankakee|US|0
JOT|Joliet|US|0
JVL|Janesville|US|0
MGC|Michigan City|US|0
MQB|Macomb|US|0
RAC|Racine|US|0
SQI|Whiteside County|US|0
VPZ|Valparaíso|US|0|Valparaiso
VYS|Peru|US|0
KCA|Xincheng|CN|24
KGE|Kaghau Island|SB|59
TNE|Tanega Shima|JP|10
OCF|Ocala|US|1
UKA|Ukunda|KE|34
CPO|Copiapó|CL|47|Copiapo
EZV|Berëzovo|RU|104|Berezovo
OPS|Sinop|BR|95
KHK|Kharg Island|IR|22
BTK|Bratsk|RU|130
KTR|Katherine|AU|99
PFB|Passo Fundo|BR|12
MSR|Muş|TR|5|Mus
SJZ|Isla de São Jorge|PT|154|Ilha de Sao Jorge
ASO|Āsosa|ET|16|Asosa
SLM|Salamanca|ES|21|SAJ SEJ
TGD|Podgorica|ME|301
ZBR|Chabahar|IR|22
BTF|Bountiful|US|3
TIW|Tacoma|US|9|GRF TCM
ACA|Acapulco|MX|39|Acapulco de Juarez
MOD|Modesto|US|9
YXT|Terrace|CA|36
MTR|Montería|CO|37|Monteria
ARD|Alor Island|ID|48|AXO
AQI|Qaisumah|SA|60
KAE|Kake|US|88
TRC|Torreón|MX|102|Torreon
WVB|Walvis Bay|NA|212
YFJ|Snare Lake|CA|43
YFS|Fort Simpson|CA|43
YRA|Gamèti|CA|43|Gameti
IRS|Sturgis|US|8
SMI|Samos|GR|53
MBL|Manistee|US|8
NGE|Ngaundere|CM|188|Ngaoundere
MNZ|Manassas|US|1
GMB|Gambēla|ET|16|Gambela
BQN|Aguadilla|PR|82
NBC|Nizhnekamsk|RU|14
SDN|Sandane|NO|74
OST|Ostende|BE|26|Ostend ZGJ
LUP|Kalaupapa|US|70
LMM|Los Mochis|MX|160
ELC|Elcho Island|AU|99
TCA|Tennant Creek|AU|99
KOK|Kokkola|FI|50
IQT|Iquitos|PE|49
MAZ|Mayagüez|PR|82|Mayagueez
CVT|Coventry|GB|2
PGF|Perpiñán|FR|6|Perpignan XPI
CYI|Chiayi|TW|69
FDE|Førde|NO|74|Forde
JIM|Jima|ET|16|Jimma
CGE|Cambridge|US|1
HAA|Hasvik|NO|74
TFF|Tefé|BR|101|Tefe
RDG|Reading|US|1
TCO|Tumaco|CO|37
SFG|San Martín|MF|307|Saint Martin
BJW|Bajawa|ID|48
SBZ|Sibiu|RO|86|SEI
HEA|Herāt|AF|133|Herat
IXS|Silchar|IN|29
OBO|Obihiro|JP|10
MRA|Misrata|LY|239|Misratah
BSO|Basco|PH|28
OMH|Urmía|IR|22|Orumiyeh
EKX|Elizabethtown|US|1
FFT|Frankfort|US|1
LWV|Lawrenceville|US|0
SER|Seymour|US|112
SME|Somerset|US|1
POP|San Felipe de Puerto Plata|DO|148|Puerto Plata
BTM|Butte|US|3
MHM|Manaoba Island|SB|59
RBK|Murrieta|US|9
LBR|Lábrea|BR|101|Labrea
AJL|Aizawl|IN|29
MIR|Monastir|TN|116
HNB|Huntingburg|US|308
SZF|Samsun|TR|5
LCC|Lecce|IT|41|LCZ
PDT|Pendleton|US|9
BBA|Balmaceda|CL|309
PAS|Paros|GR|53|Nisi Paros
CJJ|Cheongju-si|KR|61
UDR|Udaipur|IN|29
TLE|Toliara|MG|119
LPT|Lampang|TH|25
OGS|Ogdensburg|US|1
VCL|Chu Lai|VN|62
EGX|Egegik|US|40
OZH|Zaporiyia|UA|90|Zaporizhzhya
GYA|Guayaramerín|BO|117|Guayaramerin
AIR|Aripuanã|BR|95|Aripuana
ILE|Killeen|US|0|GRK HLR
YBE|Uranium City|CA|184
LWM|Lawrence|US|1
TYL|Talara|PE|49
ZYL|Sylhet|BD|103
IRG|Lockhart River|AU|20
WEF|Weifang|CN|24
CUE|Cuenca|EC|126
FXY|Forest City|US|0
IFJ|Ísafjörður|IS|106|Isafjoerdur
PIH|Pocatello|US|145
MFU|Mfuwe|ZM|162
FLD|Fond du Lac County|US|0
HAG|La Haya|NL|7|The Hague ZXY ZYH
ZDT|Coira|CH|32|Chur
AOH|Lima|US|1
FDY|Findlay|US|1
ILN|Wilmington|US|1
MWO|Middletown|US|1
RID|Richmond|US|112
RKT|Ras Al Khaimah|AE|15|RHR
QNQ|Nimega|NL|7|Nijmegen
URY|Qurayyat|SA|60
TJX|Otay Mesa|US|9|SDM
CLW|Clearwater|US|1
BCM|Bacău|RO|86|Bacau
LUQ|San Luis|AR|310
YBL|Campbell River|CA|36|YHH
MEN|Mende|FR|6
DJN|Delta Junction|US|40|BIG
HKB|Healy Lake|US|40
YLC|Kimmirut|CA|96
GDV|Glendive|US|3
GGW|Glasgow|US|3
HVR|Havre|US|3
OLF|Wolf Point|US|3
PEZ|Penza|RU|14
ROI|Roi Et|TH|25
AGO|Magnolia|US|0
RAJ|Rājkot|IN|29|Rajkot
ZRJ|North Caribou Lake First Nation|CA|93
VNC|Venice|US|1
GYU|Guyuan|CN|24
INB|Independence and Mango Creek|BZ|118
QUO|Uyo|NG|80
GLO|Gloucester|GB|2
AAR|Tirstrup|DK|66|ZBU ZID ZJH
BRY|Bardstown|US|1
NGK|Nogliki|RU|144
IIL|Īlām|IR|22|Ilam
SAE|Saattut|GL|100
TMH|Tanah Merah|ID|129
TMU|Tambor|CR|131
SHW|Sharurah|SA|60
KUO|Kuopio|FI|50
ZLO|Manzanillo|MX|39
PZO|Ciudad Guayana|VE|94
SFX|San Félix|VE|94|San Felix PZO
VIG|El Vigía|VE|94|El Vigia
DNV|Danville|US|0
BRD|Brainerd|US|0
USR|Ust-Nera|RU|224
SOJ|Sørkjosen|NO|74|Sorkjosen
OKL|Oksibil|ID|129
VLS|Valesdir|VU|67
KRP|Karup|DK|66
TBP|Tumbes|PE|49
BXG|Bendigo|AU|38
RZR|Ramsar|IR|22
SYJ|Sirjan|IR|22
NST|Nakhon Si Thammarat|TH|25
LAL|Lakeland|US|1
JAF|Jaffna|LK|83
URA|Oral|KZ|311
HRO|Harrison|US|0
AZR|Adrar|DZ|81
SFQ|Şanlıurfa|TR|5|Sanliurfa GNY
LAR|Laramie|US|3
TGG|Kuala Terengganu|MY|42
ALO|Waterloo|US|0
KNU|Kanpur|IN|29
MAQ|Mae Sot|TH|25
PVA|Isla de Providencia|CO|37
GHV|Brașov|RO|86|Brasov-Ghimbav International Airport
NNM|Nar'yan-Mar|RU|14
KIC|King City|US|9
STE|Stevens Point|US|0
SUE|Sturgeon Bay|US|0
PVK|Preveza|GR|53
TUP|Tupelo|US|0
GVL|Gainesville|US|1
AUN|Auburn|US|9
BLU|Emigrant Gap|US|9
HTH|Hawthorne|US|9
LSN|Los Baños|US|9|Los Banos
MAE|Madera|US|9
NFL|Fallon|US|9|FLX
RMY|Mariposa|US|9
SNS|Salinas|US|9
PUY|Pula|HR|163
YQX|Gander|CA|187
YKU|Chisasibi|CA|19
SZP|Santa Paula|US|9
HOB|Hobbs|US|3|HBB
HIN|Chinju|KR|61|XJX
DUI|Duisburgo|DE|4|Duisburg
TKE|Tenakee Springs|US|71
EKO|Elko|US|9
BUU|Muara Bungo|ID|23
YCG|Castlegar|CA|36
NZL|Zhalantun|CN|24
MPR|Mc Pherson|US|0
BNO|Burns|US|9
BVC|Rabil|CV|191
PPP|Proserpine|AU|20
AST|Astoria|US|9
LLV|Lüliang|CN|24|Lueliang
AFN|Jaffrey|US|1
RKS|Rock Springs|US|3
SNW|Thandwe|MM|146
DJB|Jambi City|ID|23
HAU|Haugesund|NO|74
MEA|Macaé|BR|12|Macae
YYB|North Bay|CA|19
MDU|Mendi|PG|45
CAW|Campos dos Goytacazes|BR|12
RIW|Riverton|US|3
NIG|Nikunau Island|KI|76
OOT|Onotoa|KI|76
TMN|Tamana|KI|76
CHU|Chuathbaluk|US|40
LBL|Liberal|US|0
RVV|Raivavae|PF|30|Raivavae Island
UAQ|Ciudad de San Juan|AR|312|San Juan
GGA|Isla Graciosa|ES|139|Graciosa Island
MJV|Murcia|ES|21|EMU RMU XUT
SKT|Sialkot|PK|109
SCV|Suceava|RO|86
JHM|Kapalua|US|70
RBG|Roseburg|US|9
BAR|Qionghai|CN|24|QHX
BPO|Bo'ao|CN|24|BAR
KCT|Koggala|LK|83
OXR|Oxnard|US|9
DAG|Daggett|US|9
HMT|Hemet|US|9
MHV|Mojave|US|9
PMD|Palmdale|US|9
TOA|Torrance|US|9
WJF|Lancaster|US|9
MMS|Marks|US|0
MNN|Marion|US|1
AIS|Arorae|KI|76
BEZ|Beru Island|KI|76
TSU|Tabiteuea|KI|76
OVS|Sovetskiy|RU|104
DAN|Danville|US|1
IPT|Williamsport|US|1
ZQZ|Zhangjiakou|CN|24
SLN|Salina|US|0
BZX|Bazhong|CN|24
EKI|Elkhart|US|112
SFN|Ciudad de Santa Fe|AR|168|Santa Fe
STW|Stavropol|RU|14
HLH|Ulanhot|CN|24
VHM|Vilhelmina|SE|46
RMT|Rimatara|PF|30
OUD|Oujda|MA|78
AGH|Helsingborg|SE|46|XYH XYQ
IFP|Bullhead City|US|13
RQA|Ruoqiang|CN|24
TKX|Takaroa Atoll|PF|30
INA|Intá|RU|14|Inta
SHB|Nakashibetsu|JP|10
MJN|Mahajanga|MG|119
OGU|Ordu|TR|5
HSP|Hot Springs|US|1
JAU|Jauja|PE|49
SNN|Shannon|IE|75
IGR|Puerto Iguazú|AR|168|Puerto Iguazu
OGD|Ogden|US|3|HIF
IBR|Ibaraki|JP|10
FMA|Ciudad de Formosa|AR|168|Formosa
HMV|Hemavan|SE|46
SYO|Sakata|JP|10
CZM|Cozumel|MX|58
DDC|Dodge City|US|0
YCS|Chesterfield Inlet|CA|128
YXN|Whale Cove|CA|128
YQL|Lethbridge|CA|43
OCH|Nacogdoches|US|0
DOM|Dominica|DM|313|DCF
JMJ|Lancang Lahu Autonomous County|CN|24
YYG|Charlottetown|CA|132
DTB|Siborong-Borong|ID|23
EZS|Elazığ|TR|5|Elazig
ATY|Watertown|US|0
EFL|Kefalonia Island|GR|53
GXF|Seiyun|YE|314
MQF|Magnitogorsk|RU|104
CEM|Central|US|40
EAA|Eagle|US|40
MLY|Manley Hot Springs|US|40
SVS|Stevens Village|US|40
DHM|Dharamsala|IN|29
MJT|Mitilene|GR|53|Mytilene
BKY|Bukavu|CD|197
IMT|Iron Mountain|US|315
SSM|Sault Ste. Marie|US|8|CIU
YQY|Sydney|CA|316
ESC|Escanaba|US|8
OZC|Ozamiz City|PH|28
HUY|Humberside|GB|2
CLM|Port Angeles|US|9
CVO|Corvallis|US|9|QWY
KUA|Kuantan|MY|42|ZJB
GMR|Totegegie|PF|317
PZL|Phinda Private Game Reserve|ZA|27
TOY|Toyama|JP|10
YUM|Yuma|US|13|LGF
YHD|Dryden|CA|93
GEV|Gällivare|SE|46|Gaellivare
BAM|Battle Mountain|US|9
CAP|Cabo Haitiano|HT|209|Cap-Haitien
PIR|Pierre|US|0
PAO|Palo Alto|US|9
LRR|Lār|IR|22|Lar
AMW|Ames|US|0
AXG|Algona|US|0
BRL|Burlington|US|0
CCY|Charles City|US|0
CIN|Carroll|US|0
CSQ|Creston|US|0
DBQ|Dubuque|US|0
DVN|Davenport|US|0
EOK|Keokuk|US|0
HPT|Hampton|US|0
IDG|Ida Grove|US|0
IJX|Jacksonville|US|0
IRK|Kirksville|US|0
MIW|Marshalltown|US|0
MUT|Muscatine|US|0
ONA|Winona|US|0
OTM|Ottumwa|US|0
POH|Pocahontas|US|0
STJ|St. Joseph|US|0|Saint Joseph
UIN|Quincy|US|0
TUO|Taupo|NZ|33
CRP|Corpus Christi|US|0|CUX NGP NGW
YXH|Medicine Hat|CA|43
AOR|Alor Setar|MY|42
IJK|Izhevsk|RU|178
EAR|Kearney|US|0
BKZ|Bukoba|TZ|85
FDK|Frederick|US|1
HZL|Hazleton|US|1
PSB|Bellefonte|US|1
EAM|Najrán|SA|60|Najran
JAE|Jaén|PE|49|Jaen
VSA|Villahermosa|MX|243
DIE|Antsiranana|MG|119
BSA|Boosaaso|SO|183|Bosaso
VPY|Chimoio|MZ|113
OVD|Asturias|ES|21|Asturias Airport
ZHY|Zhongwei|CN|24
KXB|Pomalaa|ID|48
BCB|Blacksburg|US|1
YGL|Radisson|CA|19
SVB|Sambava|MG|119
KLH|Kolhāpur|IN|29|Kolhapur
JYR|Jiroft|IR|22
VDH|Dong Hoi|VN|25|GJong Hoi
VEL|Vernal|US|3
INL|International Falls|US|0
HRL|Harlingen|US|0
ZAD|Zadar|HR|163
PPV|Port Protection|US|71
MMJ|Matsumoto|JP|10
MYG|Mayaguana|BS|89
YOJ|High Level|CA|43
EFK|Newport|US|1
YVZ|Deer Lake|CA|93
YRF|Cartwright|CA|151
TYF|Torsby|SE|46
UEL|Quelimane|MZ|113
HUX|Huatulco|MX|39|Santa Maria Huatulco
FRL|Forlì|IT|41|Forli
TRM|Thermal|US|9
YHP|Poplar Hill First Nation|CA|93
MRZ|Moree|AU|11
LRS|Léros Island|GR|53|Leros Island
OBI|Óbidos|BR|244|Obidos
ABI|Abilene|US|0|DYS
WBU|Boulder|US|3|XHH
CIH|Changzhi|CN|24
BKS|Bengkulu|ID|23|ENG
MSL|Muscle Shoals|US|0
IQM|Qiemo|CN|24
SHL|Shillong|IN|29
IGM|Kingman|US|13
EAE|Emae Island|VU|67
BTC|Batticaloa|LK|83|PQD
POQ|Poole|GB|2
BKE|Baker City|US|9
LGD|La Grande|US|9
MWH|Moses Lake|US|9
MYL|McCall|US|145
ONO|Ontario|US|145
RLD|Richland|US|9
DDG|Dandong|CN|24|DDA
REX|Reynosa|MX|318
MOH|Morowali Regency|ID|48|MWS
MMN|Stow|US|1
FSM|Fort Smith|US|0
DJH|Jebel Ali Village|AE|15
CNH|Claremont|US|1
ESN|Easton|US|1
ORU|Oruro|BO|117
LNO|Leonora|AU|35
MKR|Meekatharra|AU|35
PQI|Presque Isle|US|1
BIQ|Biarriz|FR|6|Biarritz
CTX|Cortland|US|1
KKR|Kaukura|PF|30
SQD|Shangrao|CN|24
PUB|Pueblo|US|3
NNL|Nondalton|US|40
PDB|Pedro Bay|US|40
KGQ|Kangersuatsiaq|GL|100
TMM|Toamasina|MG|119
AKR|Akure|NG|80
OGZ|Vladicáucaso|RU|14|Vladikavkaz
HEZ|Natchez|US|0
WHK|Whakatane|NZ|33
TML|Tamale|GH|134
AUC|Arauca|CO|37
PKZ|Pakse|LA|149
BGN|Belaya Gora|RU|224
DPT|Deputatsky|RU|111
UKG|Ust-Kuyga|RU|111
TBT|Tabatinga|BR|101
MLX|Malatya|TR|5
AAA|Isla de Todos Santos|PF|30|Anaa
SAD|Safford|US|13
AQJ|Aqaba|JO|105
RBA|Rabat|MA|78|RRB
LNB|Lamen|VU|67
YZS|Coral Harbour|CA|319
KBU|Kotabaru Hilir|ID|48
CEY|Murray|US|0
CKV|Clarksville|US|0
MAW|Malden|US|0
PHT|Paris|US|0
POF|Poplar Bluff|US|0
ARV|Minocqua|US|0
CAD|Cadillac|US|8
CLI|Clintonville|US|0
MFI|Marshfield|US|0
MNM|Menominee|US|315
MTW|Manitowoc|US|0
OSH|Oshkosh|US|0
SBM|Sheboygan|US|0
KEO|Odienne|CI|127
AID|Anderson|US|112
BTL|Battle Creek|US|8
ENL|Centralia|US|0
GRE|Greenville|US|0
GSH|Goshen|US|112
HUF|Terre Haute|US|112
JXN|Jackson|US|8
MTO|Coles County Memorial|US|0
MVN|Mount Vernon|US|0
MZZ|Marion|US|112
OKK|Kokomo|US|112
VLA|Vandalia|US|0
SOW|Show Low|US|13
ADE|Adén|YE|314|Aden
FMI|Kalemie|CD|197
TAM|Tampico|MX|102
JEF|Jefferson City|US|0
CFE|Clermont-Ferrand|FR|6
IXL|Leh|IN|29
MGT|Millingimbi Island|AU|99
XIL|Xilin Hot|CN|24
WNP|Naga|PH|28
CMG|Corumbá|BR|228|Corumba
UGC|Urgench|UZ|306|Urganch
CLY|Calvi|FR|6
SFL|Fogo Island|CV|191
ZND|Zinder|NE|238
VLN|Valencia|VE|94
KAW|Kawthaung|MM|146|Kawthoung
SHM|Shirahama|JP|10
NDR|Nador|MA|78
ULY|Uliánovsk|RU|320|Ulyanovsk ULV
ZWY|Gouda Railway Station|NL|7
AJF|Sakakah|SA|60
IVR|Inverell|AU|11
YYY|Mont-Joli|CA|19
SMA|Santa Maria Island|PT|154
DLY|Dillon's Bay|VU|67
RMG|Rome|US|1
GPS|Isla Baltra|EC|321|Baltra Island
IKI|Iki Shi|JP|10
CAY|Cayena|GF|322|Cayenne
TGH|Tongoa Island|VU|67
ENV|Wendover|US|3
WBM|Wapenamanda|PG|45
VCT|Victoria|US|0
YON|Trashigang|BT|289
IGG|Igiugig|US|40
VGO|Vigo|ES|21|VBT YJR
TTJ|Tottori-shi|JP|10
FTU|Tolanaro|MG|119
NAA|Narrabri|AU|11
ZKP|Zyryanka|RU|224
LAW|Lawton|US|0|FSI
DGO|Victoria de Durango|MX|102
JXA|Jixi|CN|24
AOS|Amook Island|US|40
KPY|Port Bailey|US|40
SML|Stella Maris|BS|89
THL|Tachilek|MM|146
GGG|Longview|US|0
MQM|Mardin|TR|5
WAG|Whanganui|NZ|33
SPA|Spartanburg|US|1
DOD|Dodoma|TZ|85
MKL|Jackson|US|0
TPP|Tarapoto|PE|49
RNB|Ronneby|SE|46|XWK XXY
JIQ|Qianjiang|CN|24|JQJ
IXY|Kāndla|IN|29|Kandla
TEN|Tongren|CN|24|DEJ
KYA|Konya|TR|5
VAA|Vaasa|FI|50
AUY|Anatom|VU|67|Anatom Island
MFK|Mazucun|TW|69
OGB|Orangeburg|US|1
KGF|Karaganda|KZ|110|Karagandy
BKG|Branson|US|0|PLK
AAE|Annaba|DZ|81
EDR|Pormpuraaw|AU|20
TWT|Bongao|PH|28
WUA|Wuhai|CN|24
PUK|Atoll Pukarua|PF|30
SCU|Santiago de Cuba|CU|155
UBJ|Ube|JP|10
HIO|Hillsboro|US|9
HYR|Hayward|US|0
ATS|Artesia|US|3
RMF|Marsa Alam|EG|52
ASM|Asmara|ER|323
MVR|Maroua|CM|188
UBW|Bridgwater|GB|2
KCM|Kahramanmaraş|TR|5|Kahramanmaras
VPG|Vipingo|KE|34
CZS|Cruzeiro do Sul|BR|264
UKI|Ukiah|US|9
DHI|Dhangaḍhi̇̄|NP|64|Dhangadhi
DRV|Dharavandhoo|MV|124
JSR|Jessore|BD|103
SPD|Saidpur|BD|103
BNK|Ballina|AU|11
KVK|Apatity|RU|14
NLG|Nelson Lagoon|US|40
AGR|Agra|IN|29
SPN|Saipan|MP|324
BPT|Beaumont|US|0|BMT
KKB|Kitoi Bay|US|40
SDR|Santander|ES|21|DHS YJL
MVM|Kayenta|US|3
TCG|Tacheng|CN|24
TBB|Tuy Hoa|VN|62
JSU|Maniitsoq|GL|100
AGN|Angoon|US|71
PEC|Pelican|US|71
TST|Trang|TH|25
GWT|Westerland|DE|4
UBA|Uberaba|BR|12
GLE|Gainesville|US|0
RNT|Renton|US|9
ABR|Aberdeen|US|0
KZO|Kyzylorda|KZ|325
MQY|Smyrna|US|0
TEK|Tatitlek|US|40
KSN|Kostanái|KZ|326|Kostanay
VBY|Visby|SE|46
WMC|Winnemucca|US|9
KHZ|Kauehi|PF|30
FPO|Freeport|BS|89
APN|Alpena|US|8
URJ|Uray|RU|104
CWJ|Cangyuan Va Autonomous County|CN|24
YGR|Islas de la Magdalena|CA|132|Iles de la Madeleine
FMN|Farmington|US|3
KOP|Nakhon Phanom|TH|25
WIN|Winton|AU|20
SPY|San Pedro|CI|127|San-Pedro
QXB|Aix-en-Provence|FR|6
LMT|Klamath Falls|US|9
TBU|Nuku'alofa|TO|327
MYV|Marysville|US|9|BAB
MCV|Here’s Your Chance Mine|AU|99|Here's Your Chance Mine
LCG|A Coruña|ES|21|A Coruna LRN YJC
YHS|Sechelt|CA|36
TBO|Tabora|TZ|85
WLW|Willows|US|9
PIN|Parintins|BR|101
ESS|Essen|DE|4|ESZ
ZOO|Mülheim an der Ruhr|DE|4|Muelheim ESS
MIV|Millville|US|1
LDE|Tarbes-Lourdes-Pyrénées|FR|6|Tarbes-Lourdes-Pyrenees Airport
MWF|Maewo Island|VU|67
BJI|Bemidji|US|0
AOQ|Aappilattoq|GL|100
OGX|Uargla|DZ|81|Ouargla
JDO|Juazeiro do Norte|BR|141
SQJ|Sanming|CN|24
BVB|Boa Vista|BR|328
LHG|Lightning Ridge|AU|11
MDG|Mudanjiang|CN|24
GNF|Quincy|US|9
ARU|Araçatuba|BR|12|Aracatuba
GQQ|Galion|US|1
MFD|Mansfield|US|1
PHN|Port Huron|US|8
LTO|Loreto|MX|160
IRI|Iringa|TZ|85
MFA|Mafia Island|TZ|85
OLM|Olympia|US|9
LFR|La Fría|VE|94|La Fria
BGF|Bangui|CF|329
WGN|Shaoyang|CN|24|SYG
BLH|Blythe|US|9
BWC|Brawley|US|9
CGZ|Casa Grande|US|13
CLR|Calipatria|US|9
CXL|Calexico|US|9
GYR|Goodyear|US|13
IPL|Imperial|US|9|NJK
KNB|Kanab|US|3
TNP|Twentynine Palms|US|9
JTC|Bauru|BR|12
DNM|Denham|AU|35|MJK
MJK|Monkey Mia|AU|35
RGK|Gorno-Altaysk|RU|255
HGO|Korhogo|CI|127
FLA|Florencia|CO|37
IBA|Ibadán|NG|80|Ibadan
BRA|Barreiras|BR|115
NNT|Nan|TH|25
BLF|Bluefield|US|1
LNP|Wise|US|1
PSK|Dublin|US|1
VJI|Abingdon|US|1
KDH|Kandahar|AF|133
LLJ|Lubuklinggau|ID|23
ENU|Enugu|NG|80
KPW|Keperveyem|RU|330
WUT|Xinzhou|CN|24
KSO|Kastoria|GR|53
IRJ|Ciudad de La Rioja|AR|331|La Rioja
CFR|Caen|FR|6
WKJ|Wakkanai|JP|10
VAF|Valence|FR|6|XHK
SSI|Brunswick|US|1|BQK
HZA|Heze|CN|24
PTV|Porterville|US|9
FEG|Ferganá|UZ|176|Fergana
RGA|Río Grande|AR|288|Rio Grande
PPQ|Paraparaumu|NZ|33
PUC|Price|US|3
MTT|Minatitlán|MX|39|Minatitlan
PKP|Atoll Pukapuka|PF|30
SWQ|Sumbawa Besar|ID|48|LYK
DYU|Dushanbe|TJ|332
BVO|Bartlesville|US|0
CDH|Camden|US|0
CNU|Chanute|US|0
EMP|Emporia|US|0
FLP|Flippin|US|0
MKO|Muskogee|US|0|HAX
MLC|McAlester|US|0
PBF|Pine Bluff|US|0
PLK|Point Lookout|US|0
PNC|Ponca City|US|0
PPF|Parsons|US|0
ROG|Rogers|US|0
WLD|Winfield|US|0
DHG|Dalnegorsk|RU|111
KVR|Kavalerovo|RU|111
PLQ|Palanga|LT|161|XJK
CTC|San Fernando del Valle de Catamarca|AR|218|Catamarca
RET|Røst|NO|74|Rost
ENI|El Nido|PH|28
HFH|Hereford|GB|2
AHO|Alguer|IT|41|Alghero
AAF|Apalachicola|US|1
LLM|Lomlom|SB|59
BAL|Batman|TR|5
VIL|Dajla|EH|333|Dakhla
VRA|Varadero|CU|155|VRO
PRA|Paraná|AR|168|Parana
DEE|Yuzhno-Kurilsk|RU|144
ITU|Iturup Island|RU|144|BVV
AKB|Atka|US|281
SVD|Isla de San Vicente|VC|334|Saint Vincent
TGQ|Tangara|BR|95
SKB|Basseterre|KN|335
YGX|Gillam|CA|93
RWI|Rocky Mount|US|1
WWP|Whale Pass|US|71
NUK|Nukutavake|PF|30
CBE|Cumberland|US|1
DKK|Dunkirk|US|1
EKN|Jennings Randolph Field|US|1
FKL|Franklin|US|1
JHW|Jamestown|US|1
ELD|El Dorado|US|0
IPH|Ipoh|MY|42
CBT|Catumbela|AO|150
OXB|Bissau|GW|336
ISW|Wisconsin Rapids|US|0
KIE|Kieta|PG|280
SOP|Southern Pines|US|1
TMS|Santo Tomé|ST|337|Sao Tome
CIR|Cairo|US|0
BDU|Bardufoss|NO|74
RMU|Corvera|ES|21
SXO|São Félix do Araguaia|BR|95|Sao Felix do Araguaia
PDA|Inírida|CO|37|Inirida
JMO|Jomsom|NP|64
PCR|Puerto Carreño|CO|37|Puerto Carreno
MII|Marília|BR|12|Marilia
USK|Usinsk|RU|14
URS|Kursk|RU|14
PAD|Paderborn|DE|4
GAY|Gaya|IN|29
LLY|Mount Holly|US|1
TAP|Tapachula|MX|243|Tapachula de Cordova y Ordonez
LNL|Longnan|CN|24
OAJ|Jacksonville|US|1
YLX|Yulin|CN|24
GIB|Gibraltar|GI|338
AOG|Anshan|CN|24|VBL
ROR|Koror|PW|339
SJT|San Angelo|US|0|GOF
XCH|Christmas Island|CX|340
LUL|Laurel|US|0|HBG PIB
MEI|Meridian|US|0
AOI|Ancona|IT|41
GVR|Governador Valadares|BR|12
NKT|Provincia de Şırnak|TR|5|Sirnak
ANY|Anthony|US|0
BGD|Borger|US|0
CVN|Clovis|US|3|CVS
GBD|Great Bend|US|0
HUT|Hutchinson|US|0
PZI|Panzhihua|CN|24
IRM|Igrim|RU|104
KNQ|Kone|NC|114
COD|Cody|US|3
SZE|Samara|ET|16
AJI|Ağrı|TR|5|Agri
EJH|Al Wajh|SA|60
APW|Apia|WS|341|FGI
ILR|Ilorin|NG|80
NZH|Manzhouli|CN|24
ERL|Erenhot|CN|24
XBJ|Bīrjand|IR|22|Birjand
EQS|Esquel|AR|218
MYP|Mary|TM|206
YQD|The Pas|CA|93|XDZ
LZY|Nyingchi Prefecture|CN|24
AFL|Alta Floresta|BR|95
EUN|El Aaiún|EH|333|Laayoune
ABS|Abu Simbel|EG|52
OHH|Okha|RU|144
LSY|Lismore|AU|11
KDV|Vunisea|FJ|77
AXP|Spring Point|BS|89
QRW|Warri|NG|80
CVU|Vila do Corvo|PT|154
BAF|Westfield|US|1
DOV|Dover|US|1
EEN|Keene|US|1
MGJ|Montgomery|US|1
VSF|Springfield|US|1
CZU|Corozal|CO|37
HIB|Hibbing|US|0
DDD|Kudahuvadhoo|MV|124
KRN|Kiruna|SE|46
KDU|Skardu|PK|109
JSH|Sitía|GR|53|Sitia
CDP|Kadapa|IN|29
MVT|Mataiva|PF|30
MAS|Isla del Senor Basco|PG|45|Manus Island
WAE|Wadi ad-Dawasir|SA|60
CBF|Council Bluffs|US|0
FRM|Fairmont|US|0
ICL|Clarinda|US|0
SLB|Storm Lake|US|0
SPW|Spencer|US|0
BVH|Vilhena|BR|269
TIZ|Tari|PG|45
ERN|Eirunepé|BR|342|Eirunepe
ABY|Albany|US|1|NAB
TLK|Talakan|RU|68
OMM|Marmūl|OM|63|Marmul
DIL|Dili|TL|343
LEW|Lewiston|US|1
LLX|Lyndonville|US|1
MPV|Barre|US|1
GOQ|Golmud|CN|24
LPM|Lamap|VU|67
SWJ|South West Bay|VU|67
CCK|Islas Cocos|CC|344|Cocos Islands
BEB|Benbecula Island|GB|2
BQJ|Batagay|RU|111
NCN|Chenega|US|40
JMU|Jiamusi|CN|24
YQU|Grande Prairie|CA|43
EAS|San Sebastián|ES|21|San Sebastian FDD YJH
BQW|Balgo Hill|AU|35
PAG|Pagadian|PH|28
TRL|Terrell|US|0
GMZ|La Gomera|ES|139|La Gomera Airport
CKH|Chokurdakh|RU|224
CYX|Cherskiy|RU|224
IKS|Tiksi|RU|68
SUY|Suntar|RU|68
SYS|Saskylakh|RU|68
USA|Concord|US|1
INH|Inhambane|MZ|113
KUZ|Kuummiut|GL|100|Kuummiit
SGG|Sermiligaaq|GL|100
JKL|Kalymnos Island|GR|53
JUL|Juliaca|PE|49
JNX|Náxos|GR|53|Naxos
WUZ|Wuzhou|CN|24|KZZ
VXE|Isla de São Vicente|CV|191|Sao Vicente
SHS|Jingzhou|CN|24|EJJ
XSC|South Caicos Island|TC|174
SWO|Stillwater|US|0
LDY|Derry|GB|2
CHW|Cheltenham|GB|2
APK|Apataki|PF|30
HYS|Hays|US|0
HMB|Sohag|EG|52
RSA|Ciudad de Santa Rosa|AR|249|Santa Rosa
AFO|Afton|US|3
EVW|Evanston|US|3
LGU|Logan|US|3
LND|Lander|US|3
RWL|Rawlins|US|3
SAA|Saratoga|US|3
SPF|Spearfish|US|3
WRL|Worland|US|3
AIP|Adampur|IN|29
KSC|Košice|SK|263|Kosice
GBI|Kalaburagi|IN|29
GER|Nueva Gerona|CU|155
NYR|Nyurba|RU|68
OVI|Oviedo|ES|21|OVO
YFO|Flin Flon|CA|93
SDP|Sand Point|US|40
FNI|Nimes|FR|6|NPD ZYN
ULN|Ulán Bator|MN|345|Ulan Bator UBN
MBI|Mbeya|TZ|85
TCR|Thoothukudi|IN|29
ASV|Amboseli Safari Camp|KE|34
LOY|Loyengalani|KE|34
MCP|Macapá|BR|125|Macapa
FEN|Ilha de Fernando de Noronha|BR|346
MJC|Man|CI|127
JUH|Chizhou|CN|24
IPI|Ipiales|CO|37
ULK|Lensk|RU|68
LRU|Las Cruces|US|3
CNM|Carlsbad|US|3
RNJ|Yoronjima|JP|10
PHS|Phitsanulok|TH|25
WUS|Ciudad de Wuyishan|CN|24|Wuyishan
BUQ|Bulawayo|ZW|201
MYW|Mtwara|TZ|85
BFG|Glen Canyon National Recreation Area|US|3
BPX|Chamdo|CN|24|Qamdo
SGR|Sugar Land|US|0
KVX|Kírov|RU|347|Kirov
RCU|Ciudad de Río Cuarto|AR|168|Rio Cuarto
BPE|Qinhuangdao|CN|24
AJY|Agadez|NE|238
BPG|Barra do Garças|BR|95|Barra do Garcas
IGA|Inagua|BS|89
KUN|Kaunas|LT|161
LUZ|Lublin|PL|57|QLU
HSI|Hastings|US|0
OFK|Norfolk|US|0
OLU|Columbus|US|0
ONL|O'Neill|US|0
DPL|Dipólog|PH|28|Dipolog
SMT|Sorriso|BR|95
CRZ|Türkmenabat|TM|206|Tuerkmenabat
PAF|Pakuba|UG|107
PGO|Pagosa Springs|US|3
CAB|Cabinda|AO|150
OZZ|Ouarzazate|MA|78
YYD|Smithers|CA|36
CPC|San Martín de los Andes|AR|249|San Martin de los Andes
HJJ|Huaihua|CN|24|UIG
YBG|Saguenay|CA|19
JPR|Ji Paraná|BR|269|Ji Parana
IKE|Ikerasak|GL|100
YWL|Williams Lake|CA|36
HUN|Hualien City|TW|69
BAS|Balalai Island|SB|59
RLK|Bayannur Shi|CN|24
ODY|Muang Xay|LA|149
KLF|Kaluga|RU|14
YPY|Fort Chipewyan|CA|43
BLA|Barcelona|VE|94
NNB|Santa Ana Island|SB|59
UME|Umeå|SE|46|Umea
RIB|Riberalta|BO|117
JIO|Tiakur|ID|129
NRE|Namrole|ID|129
CIY|Comiso|IT|41
BFF|Scottsbluff|US|3
LBF|North Platte|US|0
JGB|Jagdalpur|IN|29
KHD|Khorramabad|IR|22
ACI|Alderney|GG|223
COE|Coeur d'Alene|US|9
DIK|Dickinson|US|3
AEL|Albert Lea|US|0
ASX|Ashland|US|0
AUM|Austin|US|0
IWD|Ironwood|US|315
RWF|Redwood Falls|US|0
ULM|New Ulm|US|0
JUJ|San Salvador de Jujuy|AR|348
KGP|Kogalym|RU|104
ZIH|Zihuatanejo|MX|39|Ixtapa-Zihuatanejo
SXK|Saumlaki|ID|129
AIZ|Lake of the Ozarks State Park|US|0
ALN|Alton|US|0
DMO|Sedalia|US|0
FAM|Farmington|US|0
SIK|Sikeston|US|0
TBN|Fort Leonard Wood|US|0
VIH|Vichy|US|0
YGP|Gaspé|CA|19|Gaspe XDD
KSY|Kars|TR|5
ATD|Ato’ifi|SB|59|Ato'ifi
PRS|Parasi|SB|59
RBV|Ramata Island|SB|59
RNA|Arona|SB|59
AEU|Abu Musa Island|IR|22
NYA|Nyagan|RU|104
HSA|Turkistán|KZ|110|Turkistan
AYM|Yas Island|AE|15
CRX|Corinth|US|0
CSV|Crossville Memorial|US|0
GWO|Greenwood|US|0
HAB|Hamilton|US|0
JBR|Jonesboro|US|0
MRC|Condado de Maury|US|0|Maury County
OLV|Olive Branch|US|0
RNC|McMinnville|US|0
THA|Tullahoma|US|0|TUH
UBS|Columbus|US|0|CBM GTR
UOX|Oxford|US|0
PBM|Paramaribo|SR|349|EAX ORG
VXC|Lichinga|MZ|113
DIN|Dien Bien Phu|VN|25
HDS|Hoedspruit|ZA|27
LAO|Laoag|PH|28
JSI|Skiathos Island|GR|53
RTG|Ruteng|ID|48
JUK|Ukkusissat|GL|100
NIQ|Niaqornat|GL|100
JTY|Astypálaia|GR|53|Astypalaia
PYG|Gangtok|IN|29
CHG|Chaoyang|CN|24
YUY|Rouyn-Noranda|CA|19
GLK|Galkayo|SO|183|Gaalkacyo
AKA|Ankang|CN|24
CED|Ceduna|AU|72
CDR|Chadron|US|3
JIK|Agios Kirykos|GR|53
CEU|Clemson|US|1
OKI|Oki-gun|JP|10
OUZ|Zuérate|MR|259|Zouerat
AUR|Aurillac|FR|6
DCM|Castres|FR|6
TIU|Timaru|NZ|33
HZG|Hanzhong|CN|24
AHU|Villa Alhucemas|MA|78|Al Hoceima
BVE|Brive-la-Gaillarde|FR|6
GSM|Qeshm Island|IR|22
TLN|Tolón|FR|6|Toulon XZV
FKQ|Fakfak|ID|129
CAU|Caruaru|BR|65
SET|Serra Talhada|BR|65
YPR|Prince Rupert|CA|36|XDW ZSW
YAQ|Maple Bay|CA|36
YGG|Ganges|CA|36
OSW|Orsk|RU|104
ZRI|Serui|ID|129
FNL|Fort Collins|US|3|QWF QWH
TJH|Toyooka|JP|10
PZU|Puerto Sudán|SD|167|Port Sudan
EMD|Emerald|AU|20
ALS|Alamosa|US|3
JRH|Jorhat|IN|29
NQY|Newquay|GB|2
CUQ|Coen|AU|20
BFV|Buri Ram|TH|25
EVM|Eveleth|US|0
ATM|Altamira|BR|244
AYQ|Uluru|AU|99
TNJ|Tanjung Pinang|ID|23
HKK|Hokitika|NZ|33
YTH|Thompson|CA|93
TAZ|Dasoguz|TM|206
BVS|Breves|BR|125
YKL|Schefferville|CA|19
EDN|Yedinka|RU|111
SPG|St. Petersburg|US|1
THS|Sukhothai|TH|25
BGG|Bingöl|TR|5|Bingoel
RNM|Qarn Alam|OM|63
GFK|Grand Forks|US|0|RDR
BYK|Bouaké|CI|127|Bouake
MLO|Milo|GR|53|Milos Island
NAW|Narathiwat|TH|25
KJB|Kurnool|IN|29
CDE|Chengdé|CN|24|Chengde
OAL|Cacoal|BR|269
HYG|Hydaburg|US|71
KCC|Coffman Cove|US|71
UCT|Ujtá|RU|14|Ukhta
JJD|Cruz|BR|141
AMH|Arba Minch|ET|16
PCN|Picton|NZ|33
SVC|Silver City|US|3
OHD|Ocrida|MK|199|Ohrid YZJ
IGD|Iğdır|TR|5|Igdir
COA|Columbia|US|9
UPN|Uruapan|MX|39
FRW|Francistown|BW|232
YBR|Brandon|CA|93
CXJ|Caxias do Sul|BR|12
TDX|Trat|TH|25
CEZ|Cortez|US|3
GUP|Gallup|US|3
LAM|Los Álamos|US|3|Los Alamos
EPH|Ephrata|US|9
HQM|Hoquiam|US|9
KLS|Kelso|US|9
ONP|Newport|US|9
PWT|Bremerton|US|9
SUO|Sunriver|US|9
TOH|Torres Islands|VU|67
ZIG|Ziguinchor|SN|175
ESL|Elistá|RU|14|Elista
ZPB|Sachigo Lake|CA|93
MEU|Monte Dourado|BR|244
CBQ|Calabar|NG|80
ERC|Erzincan|TR|5
TLR|Tulare|US|9
CRA|Craiova|RO|86
NAL|Nalchik|RU|14
PWQ|Pavlodar|KZ|110
MDH|Carbondale|US|0
GZG|Garzê County|CN|24|Garze County
PSE|Ponce|PR|82
AMN|Alma|US|8
GLR|Gaylord|US|8
HTL|Houghton Lake|US|8
MOP|Mount Pleasant|US|8
PKE|Parkes|AU|11
CIC|Chico|US|9
EKA|Eureka|US|9|NLN
OVE|Oroville|US|9
RBL|Red Bluff|US|9
LLO|Palopo|ID|48
ATZ|Assiut|EG|52
PPM|Pompano Beach|US|1
HNM|Hana|US|70
MUE|Waimea|US|70
PYJ|Udachni|RU|68|Udachny
HUM|Houma|US|0
YKO|Yüksekova|TR|5|Yueksekova
XTJ|Toledo|ES|21|OLT
PIM|Pine Mountain|US|1
KRO|Kurgán|RU|104|Kurgan
JFR|Paamiut|GL|100
RAL|Riverside|US|9|JRD RIR RIV
VDM|Viedma|AR|249
TWD|Port Townsend|US|9
CNJ|Cloncurry|AU|20
AXD|Alejandrópolis|GR|53|Alexandroupoli
KZI|Kozani|GR|53
DNK|Dnipró|UA|90|Dnipro
SRP|Stord|NO|74
DMB|Taraz|KZ|110
BCE|Bryce Canyon|US|3
INW|Winslow|US|13
MLF|Milford|US|3
AYS|Waycross|US|1
DBN|Dublin|US|1
EUF|Eufaula|US|0
MGR|Moultrie|US|1|MUL
TMA|Tifton|US|1
TVI|Thomasville|US|1
VLD|Valdosta|US|1|VAD
CBO|Cotabato|PH|28
MNI|Montserrat|MS|350
JJG|Jaguaruna|BR|12
KHE|Jersón|UA|90|Kherson
ZEL|Bella Bella|CA|36|YSX
HDN|Hayden|US|3
LQM|Puerto Leguízamo|CO|37|Puerto Leguizamo
TUK|Turbat|PK|109
RVE|Saravena|CO|37
AUZ|Aurora|US|0
YZZ|Trail|CA|36
INI|Niš|RS|142|Nis
BXS|Borrego Springs|US|9
OMR|Oradea|RO|86|OQR
KLX|Kalamata|GR|53
SEB|Sabha|LY|239
GXH|Xiahe County|CN|24
CYS|Cheyenne|US|3|FEW
DYR|Anádyr|RU|330|Anadyr
CME|Ciudad del Carmen|MX|243
BTN|Bennettsville|US|1
CDN|Camden|US|1
HKY|Hickory|US|1
HVS|Hartsville|US|1
SVH|Statesville|US|1
LET|Leticia|CO|37
BON|Bonaire|BQ|351|Bonaire Island
KNG|Kaimana|ID|129
KVA|Kavala|GR|53
COI|Meritt Island|US|1
LGL|Long Lellang|MY|91
ODN|Long Seridan|MY|91
IOQ|Isortoq|GL|100
TPQ|Tepic|MX|160
CHX|Changuinola|PA|31
PAB|Bilaspur|IN|29
SQN|Sanana|ID|129
IKO|Nikolski|US|281
VLE|Valle|US|13
GDE|Gode|ET|16
GGF|Almeirim|BR|244
KAO|Kuusamo|FI|50
KGA|Kananga|CD|197
IWA|Ivánovo|RU|14|Ivanovo
AVN|Aviñón|FR|6|Avignon XZN
FHU|Sierra Vista Municipal Libby Army Air Field|US|13
ABU|Atambua|ID|48
LKA|Larantuka|ID|48
RTI|Rotedale|ID|48
DJG|Djanet|DZ|81
JDF|Juiz de Fora|BR|12|IZA
FLZ|Sibolga|ID|23
BMW|Bordj Badji Mokhtar|DZ|81
FYN|Fuyun|CN|24
WOL|Wollongong|AU|11
LLI|Lalibela|ET|16
WNI|Wangi-wangi Island|ID|48
RUI|Ruidoso|US|3
DOB|Dobo|ID|129
NAM|Namlea|ID|129
NQU|Nuquí|CO|37|Nuqui
REU|Reus|ES|21|EER
YUS|Yushu|CN|24
OXD|Oxford|US|1
KAJ|Kajaani|FI|50
TQI|Tiniteqilaaq|GL|100
PGH|Pantnagar|IN|29
PBD|Porbandar|IN|29
RAH|Rafha|SA|60
SKX|Saransk|RU|14
RIL|Rifle|US|3
BZK|Bryansk|RU|14
NAH|Tahuna|ID|48
DNZ|Denizli|TR|5
BNX|Bania Luka|BA|240|Banja Luka
KME|Kamembe|RW|136
CQD|Shahr-e Kord|IR|22
PTB|Petersburg|US|1
ONJ|Odate|JP|10
ADF|Adiyaman|TR|5
NLH|Ninglang Yi Autonomous County|CN|24
AFZ|Sabzevar|IR|22
BJB|Bojnūrd|IR|22|Bojnurd
GAS|Garissa|KE|34
RXS|Roxas City|PH|28
TKP|Takapoto|PF|30
GCH|Dogonbadan|IR|22
KHY|Khūy|IR|22|Khuy
GCW|Grand Canyon|US|13
VDZ|Valdez|US|40
ATC|Arthur’s Town|BS|89|Arthur's Town
TBI|Cat Island|BS|89
CRM|Catarmán|PH|28|Catarman
SFA|Sfax|TN|116
TUI|Turaif|SA|60
HNC|Hatteras|US|1
BML|Berlin|US|1
FRY|Fryeburg|US|1
HIE|Whitefield|US|1
ISS|Wiscasset|US|1
MYU|Mekoryuk|US|84
YBC|Baie-Comeau|CA|19
CFB|Cabo Frío|BR|12|Cabo Frio
SUK|Batagay-Alyta|RU|68
NBS|Baishan|CN|24
TBR|Statesboro|US|1
ONH|Oneonta|US|1
LPF|Liupanshui|CN|24
VVZ|Illizi|DZ|81
AXA|Anguila|AI|352|Anguilla
VIT|Vitoria|ES|21|Gasteiz / Vitoria VIO VTI
UII|Utila|HN|190
TKD|Takoradi|GH|134
LLB|Libo County|CN|24
ZVK|Savannakhet|LA|149
MVP|Mitú|CO|37|Mitu
TLQ|Turfán|CN|24|Turpan
TLC|Toluca de Lerdo|MX|39|Toluca
ROO|Rondonópolis|BR|95|Rondonopolis
MQJ|Khonuu|RU|224
ONK|Olenyok|RU|68
PML|Port Moller|US|40
MPO|Mount Pocono|US|1
SKO|Sokoto|NG|80
QGN|Tarragona|ES|21
RZH|Preobrazheniye|RU|111
PBR|Puerto Barrios|GT|135
TNH|Tonghua|CN|24
TKQ|Kigoma|TZ|85
DEB|Debrecen|HU|92
ETH|Eilat|IL|87|ETM VDA
SKZ|Sukkur|PK|109
VAS|Sivas|TR|5
TTU|Tetuán|MA|78|Tetouan
UMS|Ust-Maya|RU|111
ZIX|Zhigansk|RU|68
MBZ|Maués|BR|101|Maues
LSQ|Los Ángeles|CL|47|Los Angeles
NAV|Nevşehir|TR|5|Nevsehir
YTW|Yutian Wanfang|CN|24
HOF|Hofuf|SA|60|Al Hufuf
FUN|Fongafale (atolón de Funafuti)|TV|353|Funafuti
PSR|Pescara|IT|41|PXC
EDO|Edremit|TR|5
OTK|Tillamook|US|9
PES|Petrozavodsk|RU|14
ODO|Bodaybo|RU|130
OLP|Olympic Dam|AU|72
NYU|Nyaung U|MM|146|Nyaung-U
LOE|Loei|TH|25
IAR|Yaroslavl|RU|14
NDC|Nanded|IN|29
LLF|Yongzhou|CN|24
SAB|Saba|BQ|351|Saba Island
BNI|Ciudad de Benín|NG|80|Benin City
HOG|Holguín|CU|155|Holguin
TGC|Tanjung Manis|MY|91
ACT|Waco|US|0|CNW
ADM|Ardmore|US|0|AHD
ALI|Alice|US|0
BKD|Breckenridge|US|0
BWD|Brownwood|US|0
CFD|Bryan|US|0
CRS|Corsicana|US|0
DRT|Del Río|US|0|Del Rio DLF
DUC|Duncan|US|0
ELA|Eagle Lake|US|0
ELK|Elk City|US|0
ETN|Eastland|US|0
FST|Fort Stockton|US|0
GLS|Galveston|US|0
GVT|Greenville|US|0
HPY|Baytown|US|0
LFK|Lufkin|US|0
LTS|Altus|US|0|AXS
MRF|Marfa|US|0
MWL|Mineral Wells|US|0
ONY|Olney|US|0
PEQ|Pecos|US|0
PRX|Paris|US|0
PSN|Palestine|US|0
RSN|Ruston|US|0
SEP|Stephenville Clark|US|0
SPS|Wichita Falls|US|0|KIP
TPL|Temple|US|0
TXK|Texarkana|US|0
TYR|Tyler|US|0
VHN|Van Horn|US|0
WDG|Enid|US|0|END
MHQ|Mariehamn|AX|354
SPZ|Springdale|US|0
KAD|Kaduna|NG|80
RJB|Rajbiraj|NP|64
SKH|Surkhet|NP|64
FAE|Faroe Islands|FO|355
GHA|Ghardaia|DZ|81
RDB|Red Dog Mine|US|84
JZH|Jiuzhaigou|CN|24
TUG|Tuguegarao|PH|28
NOP|Sinop|TR|5
KSR|Selayar Island|ID|48
RAQ|Muna Island|ID|48
SUG|Surigao|PH|28
SJL|São Gabriel da Cachoeira|BR|101|Sao Gabriel da Cachoeira
GES|General Santos|PH|28
TRT|Toraja|ID|48
RSD|Eleuthera Sur|BS|89|South Eleuthera
TXF|Teixeira de Freitas|BR|115
CTM|Chetumal|MX|58
BRF|Bradford|GB|2|ZFC
VKG|Rach Gia|VN|62
BRR|Barra|GB|2
LDS|Yichun|CN|24
BKM|Ba Kelalan|MY|91
TRE|Tiree|GB|2
DCY|Daocheng Xian|CN|24
KOS|Ciudad de Sihanoukville|KH|229|Sihanoukville
PET|Pelotas|BR|12
RIA|Santa Maria|BR|12
VXO|Växjö|SE|46|Vaexjoe
KSJ|Kasos Island|GR|53
CUF|Cuneo|IT|41
KMU|Kismaayo|SO|183|Kismayo
PSS|Posadas|AR|168
ARX|Aracati|BR|141
TEZ|Tezpur|IN|29
MZH|Amasya|TR|5
MJU|Mamuju|ID|48
TJL|Três Lagoas|BR|228|Tres Lagoas
ELV|Elfin Cove|US|71
YIE|Wenquan|CN|24
ILY|Islay|GB|2
TFI|Tufi|PG|45
JNZ|Jinzhou|CN|24
IHR|Iranshahr|IR|22
SNO|Sakon Nakhon|TH|25
LRH|La Rochelle|FR|6
PKV|Pskov|RU|14
MNC|Nacala|MZ|113
MVF|Mossoró|BR|141|Mossoro
LMA|Lake Minchumina|US|40
ULH|Al-'Ula|SA|60
CFN|Donegal|IE|75
SCT|Socotra|YE|314
RVD|Rio Verde|BR|12
DAM|Damasco|SY|356|Damascus
LZU|Lawrenceville|US|1
HHQ|Hua Hin|TH|25
NTX|Ranai|ID|23
AFA|San Rafael|AR|217
TMI|Tumling Tar|NP|64
YKH|Yingkou|CN|24|JYQ YDD
CSK|Cap Skirring|SN|175
LFM|Lamerd|IR|22
WJR|Wajir|KE|34
TBW|Tambov|RU|14
KPB|Point Baker|US|71
HAD|Halmstad|SE|46
KJH|Kaili|CN|24
SCY|Isla Chatham|EC|321|San Cristobal Island
AEB|Baise|CN|24
LKH|Long Akah|MY|91
SNU|Santa Clara|CU|155
EJN|Ejina Banner|CN|24
RHT|Alxa Right Banner|CN|24
BHK|Bujará|UZ|306|Bukhara
PXO|Porto Santo|PT|231|Ilha de Porto Santo
GPI|Guapí|CO|37|Guapi
EUX|Oranjestad|BQ|351
EBJ|Esbjerg|DK|66|ZBB
CYP|Calbayog City|PH|28
DLN|Dillon|US|3
LWT|Lewistown|US|3
MLS|Miles City|US|3
POY|Powell|US|3
SMN|Salmon|US|145
XQP|Quepos|CR|131
BZC|Armação dos Búzios|BR|12|Armacao dos Buzios
GDR|Angra dos Reis|BR|12
YNO|North Spirit Lake|CA|93
BHU|Bhavnagar|IN|29
DIU|Diu|IN|29
BQC|Sainte-Foy|CA|19
KBH|Kahama|TZ|85
AAH|Aquisgrán|DE|4|Aachen AAW XHJ
CWX|Willcox|US|13
PGQ|Maba|ID|129
MTE|Monte Alegre|BR|244
MBT|Masbate|PH|28
OIR|Okushiri|JP|10
PWL|Purwokerto|ID|23
BOY|Bobo-Dioulasso|BF|198
GAO|Guantánamo|CU|155|Guantanamo NBW
XKH|Phonsavan|LA|149
NLI|Nikolayevsk-on-Amure|RU|111
KHS|Khasab|OM|63
VDE|Valverde|ES|139
IXI|North Lakhimpur|IN|29
SMS|Sainte-Marie|MG|119
AGX|Agatti Island|IN|29
CLQ|Colima|MX|39
PXM|Puerto Escondido|MX|39
CKX|Chicken|US|40
CZN|Chisana|US|40
ORT|Northway|US|40
KUU|Kullu|IN|29|Kulu
NGQ|Gar|CN|24
RBQ|Rurre|BO|117|Rurrenabaque
CQW|Wulong District|CN|24
CYZ|Cauayan|PH|28
JGD|Jiagedaqi|CN|24
YNY|Yangyang|KR|61
PWE|Pevek|RU|330
FYT|Faya-Largeau|TD|230
ASY|Ashley|US|0
BBB|Benson|US|0
BDE|Baudette|US|0
BKX|Brookings|US|0
CKN|Crookston|US|0
DTL|Detroit Lakes|US|0
FFM|Fergus Falls|US|0
GPZ|Grand Rapids|US|0
HON|Huron|US|0
MHE|Mitchell|US|0
MJQ|Jackson|US|0
MML|Marshall|US|0
OTG|Worthington|US|0
SUW|Superior|US|0
TVF|Thief River Falls|US|0
YKN|Yankton|US|0
WSK|Wushan|CN|24
PBZ|Plettenberg Bay|ZA|27
IQN|Qingyang Shi|CN|24
LCX|Longyan|CN|24
EWK|Newton|US|0
LWC|Lawrence|US|0
TOP|Topeka|US|0|FOE
RKZ|Shigatse|CN|24|Xigaze
CPD|Coober Pedy|AU|72
ONS|Onslow|AU|35
KCK|Kírensk|RU|130|Kirensk
WCA|Castro|CL|47|MHC
BKB|Bikaner|IN|29
JIC|Jinchang|CN|24
PDP|Punta del Este|UY|202|PVB
YZP|Sandspit|CA|36
RKH|Rock Hill|US|1
ODW|Oak Harbor|US|9|NUW
LVO|Laverton|AU|35
WUN|Wiluna|AU|35
TGM|Târgu Mureş|RO|86|Targu Mures
SUJ|Satu Mare|RO|86|STU
WWI|Woodie Woodie|AU|35
MOQ|Morondava|MG|119
ADK|Isla Adak|US|281|Adak Island
NIU|Niau|PF|30
NCU|Nukus|UZ|306
OUL|Oulu|FI|50
DUF|Duck|US|1
LYR|Longyearbyen|SJ|357
PTX|Pitalito|CO|37
LMU|Jemaja Island|ID|173
VGZ|Villagarzon|CO|37|Villa Garzon
JGA|Jamnagar|IN|29
CGM|Mambajao|PH|28
CJM|Chumphon|TH|25
UNN|Ranong|TH|25
YZY|Zhangye|CN|24
KKS|Kashan|IR|22
DND|Dundee|GB|2|ZDU
HUO|Holingol County|CN|24
AEM|Amgu|RU|111
SXZ|Siirt|TR|5
ZAL|Valdivia|CL|47
IGT|Magás|RU|14|Magas
EJA|Barrancabermeja|CO|37
HEK|Heihe|CN|24|NJJ
CAL|Campbeltown|GB|2
JSA|Jaisalmer|IN|29
KUV|Gunsan|KR|61
WJU|Wŏnju|KR|61|Wonju
USJ|Usharal|KZ|110
GKT|Gatlinburg|US|1
KJT|Kabupaten Majalengka|ID|23
KIR|Kerry|IE|75
CAF|Carauari|BR|101
UEO|Kumejima|JP|10
CKZ|Çanakkale|TR|5|Canakkale
BRM|Barquisimeto|VE|94
CAJ|Canaima|VE|94
ACP|Marāgheh|IR|22|Maragheh
ACZ|Zābol|IR|22|Zabol
BXR|Bam|IR|22
PFQ|Pārsābād|IR|22|Parsabad
RJN|Rafsanjān|IR|22|Rafsanjan
TCX|Tabas|IR|22
JOE|Joensuu|FI|50
GAQ|Gao|ML|172
JAR|Jahrom|IR|22
YES|Yasuj|IR|22
MDI|Makurdi|NG|80
CAH|Ca Mau|VN|62
HEH|Heho|MM|146
BFX|Bafoussam|CM|188
YAZ|Tofino|CA|36|YTP
BZG|Bydgoszcz|PL|57
EMR|El Mirador National Park|GT|135
LBP|Long Banga|MY|91
LSH|Lashio|MM|146
OTI|Morotai Island|ID|129
PRH|Phrae|TH|25
YLL|Lloydminster|CA|43
BYO|Bonito|BR|228
AIA|Alliance|US|3
AXX|Angel Fire|US|3
BJC|Broomfield|US|3
GLD|Goodland|US|3
GWS|Glenwood Springs|US|3
GXY|Greeley|US|3
HDE|Holdrege|US|0
LAA|Lamar|US|3
LVS|Las Vegas|US|3
LXN|Lexington|US|0
LXV|Leadville|US|3
MCK|McCook|US|0
SNY|Sidney|US|3
STK|Sterling|US|3
TOR|Torrington|US|3
UKX|Ust’-Kut|RU|130|Ust'-Kut
LBD|Khodjent|TJ|332|Khujand
IWJ|Masuda|JP|10
GOB|Goba|ET|16
RMI|Rímini|IT|41|Rimini
IOA|Ioánina|GR|53|Ioannina
ISE|Isparta|TR|5
KYS|Kayes|ML|172
TLU|Santiago de Tolú|CO|37|Santiago de Tolu
CCC|Cayo Coco Island|CU|155
VLY|Anglesey|GB|2
RJK|Rijeka|HR|163
KZR|Kütahya|TR|5|Kuetahya
HME|Hassi Messaoud|DZ|81
BUT|Jakar|BT|289
KSL|Kassala|SD|167
YYQ|Churchill|CA|93|XAD
DBC|Baicheng|CN|24
IPC|Isla de Pascua|CL|358|Easter Island
PED|Pardubice|CZ|79|XJP
WSZ|Westport|NZ|33
CZH|Corozal|BZ|118
URG|Uruguaiana|BR|12
VAV|ʻUtu Vavaʻu|TO|327|'Utu Vava'u
QBC|Bella Coola|CA|36
FBL|Faribault|US|0
BDH|Bandar-e Lengeh|IR|22
LBC|Lubeca|DE|4|Luebeck
LSW|Lhokseumawe|ID|23
CND|Constanza|RO|86|Constanta CRN
SNE|São Nicolau|CV|191|Ilha de Sao Nicolau
GEL|Santo Ângelo|BR|12|Santo Angelo
YYE|Fort Nelson|CA|359
BAY|Baia Mare|RO|86|BAO
CHT|Chatham Island|NZ|360
NMA|Namangán|UZ|176|Namangan
VDY|Jindal Vijaynagar|IN|29|Vidyanagar Airport
NTQ|Wajima|JP|10
CSN|Carson City|US|9
IKU|Provincia de Ysyk-Kol|KG|236|Issyk-Kul Region
BIM|Bimini|BS|89|Bimini District NSB
SKU|Esciros|GR|53|Nisi Skyros
YDQ|Dawson Creek|CA|294
PSJ|Poso|ID|48
ALX|Alexander City|US|0
ANB|Anniston|US|0
APT|Condado de Marion|US|0|Marion County
DNN|Dalton|US|1|QJJ
GAD|Gadsden|US|0
GRD|Greenwood|US|1
HBG|Hattiesburg|US|0
LEE|Leesburg|US|1
LGC|LaGrange|US|1
MCB|McComb|US|0
WDR|Winder|US|1
KOV|Kokshetau|KZ|110
MEQ|Meulaboh|ID|23
RIS|Rishiri Chō|JP|10|Rishiri Cho
BFT|Beaufort|US|1
OCC|Puerto Francisco de Orellana|EC|126
PBO|Paraburdoo|AU|35
AEG|Aekgadang|ID|23
DTA|Delta|US|3
ELY|Ely|US|9
RIF|Richfield|US|3
TTD|Troutdale|US|9
DQM|Duqm|OM|63
ALM|Alamogordo|US|3|HMN
DUG|Douglas|US|13|BSQ DGL
OLS|Nogales|US|13
ONM|Socorro|US|3
MRK|Marco Island|US|1
TEQ|Provincia de Tekirdağ|TR|5|Tekirdag
BRK|Bourke|AU|11
OZG|Zagora|MA|78
YQZ|Quesnel|CA|36
MGZ|Myeik|MM|146
OMK|Omak|US|9
BOW|Bartow|US|1
FPR|Fort Pierce|US|1
GIF|Winter Haven|US|1
PHK|Pahokee|US|1
TIX|Titusville|US|1
ZPH|Zephyrhills|US|1
KGT|Kangding|CN|24
BJZ|Badajoz|ES|21|BQZ
HZH|Liping Xian|CN|24
MIT|Shafter|US|9
ZMT|Masset|CA|36
DRE|Drummond Island|US|8
VEY|Vestmannaeyjar|IS|106
CNQ|Ciudad de Corrientes|AR|168|Corrientes
INZ|In Salah|DZ|81
WHU|Wuhu|CN|24|WHA WHR
VDO|Hạ Long|VN|25|Ha Long
MOV|Moranbah|AU|20
UAP|Ua Pou Island|PF|215
MGH|Margate|ZA|27
TXE|Takengon|ID|23
UKK|Ust-Kamenogorsk|KZ|110|OEskemen
DWO|Sri Jayewardenepura Kotte|LK|83
GIU|Sigiriya|LK|83
LIG|Limoges|FR|6
TLY|Plastun|RU|111
YEI|Bursa|TR|5
NER|Chul’man|RU|68|Chul'man
NWA|Mohéli|KM|211|Moheli Island
ZBF|Bathurst|CA|256
TOM|Tombuctú|ML|172|Timbuktu
SLI|Solwezi|ZM|162
LPC|Lompoc|US|9|VBG
JYV|Jyväskylä|FI|50|Jyvaeskylae
TSM|Taos|US|3
VKT|Vorkutá|RU|14|Vorkuta
AVA|Anshun|CN|24
JSY|Siros|GR|53|Nisi Syros
ISO|Kinston|US|1
SWL|San Vicente|PH|28
UBU|Kalumburu|AU|35
AUX|Araguaína|BR|268|Araguaina
GMA|Gemena|CD|157
LGI|Isla Larga|BS|89|Long Island
SIS|Sishen|ZA|27
CTH|Coatesville|US|1
RYK|Rahim Yar Khan|PK|109
NLK|Isla Norfolk|NF|361|Norfolk Island
NBE|Enfidha|TN|116
SXY|Sidney|US|1
GYL|Argyle Diamond Mine|AU|35
PTW|Pottstown|US|1
CAR|Caribou|US|1
HUL|Houlton|US|1
MLT|Millinocket|US|1
EUQ|Province of Antique|PH|28
MNB|Moanda|CD|157
KAZ|Kao|ID|129
LNU|Malinau|ID|48
MMO|Vila do Maio|CV|191
BYC|Yacuíba|BO|117|Yacuiba
LAH|Labuha|ID|129
YMM|Fort McMurray|CA|43|NML
GUF|Gulf Shores|US|0
SGD|Sønderborg|DK|66|Sonderborg QSG
OOM|Cooma|AU|11
BSC|Ciudad de Mutis|CO|37|Bahia Solano
FYJ|Fuyuan|CN|24
BJA|Bugía|DZ|81|Bejaia
DGE|Mudgee|AU|11
PEG|Perugia|IT|41|PXB
XXW|Polish Generic Railway Station|PL|57
TNC|Tin City|US|84
TJU|Kŭlob|TJ|332|Kulob
CIX|Chiclayo|PE|49
QSF|Setif|DZ|81
CYA|Los Cayos|HT|209|Les Cayes
PMY|Puerto Madryn|AR|218
LUR|Cape Lisburne LRRS|US|84
URE|Kuressaare|EE|181
AHJ|Longri Nongmuchang|CN|24
HUU|Huánuco|PE|49|Huanuco
MVB|Franceville|GA|213
MQQ|Moundou|TD|230
YHI|Ulukhaktok|CA|43
CKS|Parauapebas|BR|125
NPY|Mpanda|TZ|85
KYZ|Kyzyl|RU|166
LWN|Gyumri|AM|205
RKA|Aratika|PF|30
KZS|Megísti|GR|53|Megisti
TKV|Tatakoto Atoll|PF|30
IXT|Pasighat|IN|29
GIT|Geita|TZ|85|GTC
KFS|Kastamonu|TR|5
ZSE|Saint-Pierre|RE|179
DWD|Ad Dawādimī|SA|60|Ad Dawadimi
LUH|Ludhiana|IN|29|HWR
OHS|Sohar|OM|63
KIT|Citera|GR|53|Cythera
UAH|Ua Huka|PF|215
BKQ|Blackall|AU|20
NSH|Nowshahr|IR|22
SZY|Szczytno|PL|57
KWF|Waterfall|US|71
KXA|Kasaan|US|71
ERH|Er-Rachidía|MA|78|Errachidia
PPN|Popayán|CO|37|Popayan
ZBL|Biloela|AU|20
GWD|Gwadar|PK|109
WUU|Wau|SS|216
BCI|Barcaldine|AU|20
HXD|Delingha|CN|24
NDE|Mandera|KE|34
WKA|Wanaka|NZ|33
CMW|Camagüey|CU|155|Camagueey
TLM|Tremecén|DZ|81|Tlemcen
CAZ|Cobar|AU|11
GBJ|Marie-Galante Island|GP|200
UIP|Quimper|FR|6
EKS|Shakhtërsk|RU|144|Shakhtersk
SWV|Evensk|RU|224
MIU|Maiduguri|NG|80
YOL|Yola|NG|80
NOC|Charlestown|IE|75
HAC|Hachijō Jima|JP|10|Hachijo Jima
RVN|Rovaniemi|FI|50
NLT|Xinyuan|CN|24
RDN|Pulau Redang|MY|42
ILQ|Ilo|PE|49
EXI|Excursion Inlet|US|71
WMN|Maroantsetra|MG|119
AKF|Al Jawf|LY|239
VQS|Isla de Vieques|PR|82|Vieques Island
ERG|Yerbogachen|RU|130
EGC|Bergerac|FR|6
AZS|Distrito de Samana|DO|148|Samana Province EPS
DTU|Wudalianchi|CN|24
ICI|Cicia Island|FJ|77
KXF|Koro|FJ|77
VBV|Vanuabalavu Island|FJ|77
BZL|Barishal|BD|103
RJH|Rajshahi|BD|103
MEC|Manta|EC|126
UOL|Kabupaten Buol|ID|48
BUN|Buenaventura|CO|37
SJE|San José del Guaviare|CO|37|San Jose del Guaviare
SVI|Eduardo Falla Solano|CO|37
ZIS|Zintan|LY|239
LKB|Lakeba Island|FJ|77
INF|In Guezzam|DZ|81
GPA|Áraxos|GR|53|Araxos
UTS|Ust-Tsilma|RU|14
HAY|Aguachica|CO|37
TME|Tame|CO|37
AKJ|Asahikawa|JP|10
CBH|Béchar|DZ|81|Bechar
GMQ|Maqin County|CN|24
KLV|Karlovy Vary|CZ|79|ZIK
RIY|Mukalla|YE|314
CXI|Kiritimati|KI|362|Kiritimati Island
TMJ|Termez|UZ|306
NOV|Huambo|AO|150
SDD|Lubango|AO|150
PEU|Puerto Lempira|HN|190
TIN|Tinduf|DZ|81|Tindouf
NEV|Charlestown|KN|335
ELG|El Menia|DZ|81
HTT|Huatugou|CN|24
ZSA|Guanahaní|BS|89|San Salvador Island
RCH|Riohacha|CO|37
GNO|Grenoble|FR|6|GNB GNH
IAM|I-n-Amenas|DZ|81
NAU|Napuka Atoll|PF|30
PGZ|Ponta Grossa|BR|12
LRM|La Romana|DO|148
PNT|Puerto Natales|CL|276
MNA|Melonguanne|ID|48
CPE|Campeche|MX|243
IXP|Pathankot Air Force Station|IN|29
JSJ|Jiansanjiang|CN|24
CVM|Ciudad Victoria|MX|102
IZT|Ixtepec|MX|39
LZC|Lázaro Cárdenas|MX|39|Ciudad Lazaro Cardenas
PDS|Piedras Negras|MX|318
EGN|Al-Junaynah|SD|167
UYL|Nyala|SD|167
BNC|Beni|CD|197
MRQ|Marinduque Island|PH|28
TBH|Isla Tablas|PH|28|Tablas Island
NVI|Navoi|UZ|306|Navoiy
RHD|Termas de Río Hondo|AR|168|Termas de Rio Hondo
RTA|Rotuma|FJ|77
OJU|Tojo Una-Una Regency|ID|48
NMF|Maafaru Island|MV|124
DZN|Zhezqazghan|KZ|110
IXX|Bidar|IN|29
KLR|Kalmar|SE|46
BSK|Biskra|DZ|81
KUD|Kudat|MY|91
NUM|Neom|SA|60
GRQ|Groninga|NL|7|Groningen
YWS|Whistler|CA|36
AZN|Andiján|UZ|176|Andijon
DOU|Dourados|BR|228
RCY|Puerto Nelson|BS|89|Port Nelson
SGX|Songea|TZ|85
RHR|Al Jazirah Al Hamra|AE|15
DLR|Dalnerechensk|RU|111
PHB|Parnaíba|BR|141|Parnaiba
ELU|El Oued|DZ|81
ESK|Eskişehir|TR|5|Eskisehir AOE
SJI|San Jose|PH|28
PZH|Zhob|PK|109
BLJ|Batna|DZ|81
JIN|Jinja|UG|107
ZTA|Atoll Tureia|PF|30
LCJ|Lodz|PL|57|LKJ
SFT|Skellefteå|SE|46|Skelleftea
BHV|Bahawalpur|PK|109
IXK|Keshod|IN|29
MJM|Mbuji-Mayi|CD|197
CLV|Caldas Novas|BR|12
JOS|Jos|NG|80
AQP|Arequipa|PE|49
ZOS|Osorno|CL|47
MPN|Mount Pleasant|FK|363
IFO|Ivano-Frankivsk|UA|90
HGN|Mae Hong Son|TH|25
BWE|Brunswick|DE|4|Braunschweig ZQU
SXV|Salem|IN|29
BIB|Baidoa|SO|183
GUO|Guriel|SO|183
CJL|Chitral|PK|109
SDT|Saidu Sharif|PK|109
PIU|Piura|PE|49
TGI|Tingo María|PE|49|Tingo Maria
PNY|Puducherry|IN|29
FBD|Fayzabad|AF|133
ZAJ|Zaranj|AF|133
VHV|Verkhnevilyuysk|RU|68
VYI|Viliúisk|RU|68|Vilyuysk
RVT|Ravensthorpe|AU|35
FAH|Farāh|AF|133|Farah
UND|Qundūz|AF|133|Kunduz
CFK|Chlef|DZ|81
CUA|Ciudad Constitución|MX|160|Ciudad Constitucion
LPX|Liepāja|LV|108|Liepaja
TII|Tarinkot|AF|133
MNS|Mansa|ZM|162
KMV|Kalemyo|MM|146
EPA|El Palomar|AR|51
NLV|Mykolayiv|UA|90
NEU|Xam Nua|LA|149
YMT|Chibougamau|CA|19
LEA|Learmonth|AU|35
PAZ|Poza Rica|MX|39|Poza Rica de Hidalgo
GAN|Gan Island|MV|124
UKH|Mukhaizna|OM|63
YAP|Yap Island|FM|277
ONQ|Zonguldak|TR|5
ETR|Santa Rosa|EC|126
CMF|Chambéry|FR|6|Chambery AIX CYY
ACH|Altenrhein|CH|32
MAK|Malakal|SS|216
NYT|Nay Pyi Taw|MM|146
ESU|Esauira|MA|78|Essaouira
EBD|El Obeid|SD|167
ELF|El Fasher|SD|167
TRO|Taree|AU|11
AXJ|Amakusa|JP|10
JBB|Jember|ID|23
SUP|Trunojoyo|ID|23
KGC|Kingscote|AU|72
CHH|Chachapoyas|PE|49
JEE|Jérémie|HT|209|Jeremie
TJS|Tanjung Selor|ID|48
WEI|Weipa|AU|20
SCR|Sälen|SE|46|Saelen
LVP|Jazīreh-ye Lāvān|IR|22|Jazireh-ye Lavan
DOL|Deauville|FR|6
HEV|Huelva|ES|21
GLN|Guelmim|MA|78
LUO|Luena|AO|150
MSZ|Moçâmedes|AO|150|Mossamedes
VHC|Saurimo|AO|150|CTV
VPE|Ondjiva|AO|150
SDE|Ciudad de Santiago del Estero|AR|168|Santiago del Estero
VOL|Volos|GR|53
HLE|Santa Elena|SH|364|Saint Helena
BHS|Bathurst|AU|11
GFN|Grafton|AU|11
DUE|Dundo|AO|150
CRI|Cerro del Coronel|BS|89|Colonel Hill
CYO|Cayo Largo|CU|155
PPG|Pago Pago|AS|365
MBE|Mombetsu|JP|10
IUE|Niue|NU|366
NAJ|Najchivén|AZ|208|Naxcivan
PSU|Putussibau|ID|173
SQG|Sintang|ID|173
PJA|Pajala|SE|46
FSP|Saint-Pierre|PM|367
KLB|Kalabo|ZM|162
PCQ|Boun Neua|LA|149
IEG|Zielona Gora|PL|57
YSK|Sanikiluaq|CA|96
AEH|Abéché|TD|230|Abeche
UNA|Una|BR|115
RIH|Río Hato|PA|31|Rio Hato
GUB|Guerrero Negro|MX|160
OSI|Osijek|HR|163
OER|Örnsköldsvik|SE|46|OErnskoeldsvik
AAD|Adado|SO|183
KRB|Karumba|AU|20
USQ|Usak|TR|5
LLK|Lankaran|AZ|208
LRT|Lorient|FR|6
UCB|Ulanqab|CN|24
YSQ|Songyuan|CN|24
GYM|Guaymas|MX|207|Heroica Guaymas
CJA|Cajamarca|PE|49
GAX|Gamba|GA|213
INU|Yaren|NR|368
KTL|Kitale|KE|34
GTS|The Granites Mine|AU|99
TCB|Treasure Cay|BS|89
TOE|Tozeur|TN|116
EVG|Sveg|SE|46
TMX|Timimún|DZ|81|Timimoun
SLX|Cayo Sal|TC|174|Salt Cay
KHM|Hkāmpti|MM|146|Hkampti
TJN|Takume|PF|30
HJR|Khajuraho|IN|29|Khajuraho Group of Monuments
TAT|Poprad|SK|263
GJL|Yiyel|DZ|81|Jijel
RDZ|Rodez|FR|6
KSQ|Qarshi|UZ|306
POR|Pori|FI|50
HPG|Shennongjia|CN|24
UUA|Bugulma|RU|14
TTT|Taitung|TW|69
BWK|Otok Brač|HR|163|Otok Brac
RRS|Røros|NO|74|Roros
IAA|Igarka|RU|166
PPE|Puerto Peñasco|MX|207|Puerto Penasco
HBQ|Haibei Tibetan Autonomous Prefecture|CN|24
SXI|Sirri Island|IR|22
LOO|Lagouat|DZ|81|Laghouat
TEE|Tébessa|DZ|81|Tebessa
HDF|Usedom|DE|4|Usedom Island
TGR|Touggourt|DZ|81
KQT|Bokhtar|TJ|332
MUH|Marsá Maţrūḩ|EG|52|Marsa Matruh
GAE|Gabes|TN|116
GAF|Gafsa|TN|116
SDG|Sanandaj|IR|22
EBH|El Bayadh|DZ|81
THX|Turukhansk|RU|166
DLE|Dole|FR|6
SNR|Saint-Nazaire|FR|6
OLA|Ørland|NO|74|Orland
MDK|Mbandaka|CD|157
SAH|Sanaá|YE|314|Sanaa
TGP|Bor|RU|166
ALP|Alepo|SY|356|Aleppo
VRC|Virac|PH|28
TID|Tiaret|DZ|81
ARW|Arad|RO|86
MJD|Moenjodaro|PK|109
TCP|Taba|EG|52
BVJ|Bovanenkovo|RU|104
DWR|Camp Dwyer|AF|133
OAZ|Camp Bastion Air Base|AF|133
JOK|Yoshkar-Ola|RU|14
KVO|Kraljevo|RS|142
MZW|Mecheria|DZ|81
BRZ|Brescia|IT|41
QDV|Jundiaí|BR|12|Jundiai
DBB|El Dabaa|EG|52
IAQ|Bahregan|IR|22
SNB|Milikapiti|AU|99
OMO|Mostar|BA|240
YJT|Stephenville|CA|187
VIN|Vinnytsya|UA|90
KXK|Komsomolsk del Amur|RU|111|Komsomolsk-on-Amur
ODE|Odense|DK|66|ZBQ ZIM
EMN|Nema|MR|259
CWC|Chernivtsi|UA|90
DOP|Dolpa|NP|64
GMO|Gombe|NG|80
KYP|Kyaukpyu|MM|146
KSD|Karlstad|SE|46
KJK|Courtrai|BE|26|Kortrijk
MAM|Heroica Matamoros|MX|318
NLD|Nuevo Laredo|MX|318
CYC|Cayo Chapel|BZ|118|Cay Chapel
BXA|Bogalusa|US|0
BXB|Irarututiga|ID|129
GYZ|Gruyere Mine Camp|AU|35
HRI|Hambantota|LK|83|HBT
MXN|Morlaix|FR|6
NGL|Ngala|ZA|27
PTN|Patterson|US|0
RHP|Manthali|NP|64
STD|Santo Domingo|VE|94
XZJ|Generic Railway Station|JP|10
ZYK|Shekou|CN|24`;
/* Aeropuertos de las ciudades que tienen varios o cuyo código no es el del aeropuerto */
window.AEROPUERTOS={"SRI":"AAP","ACV":"ACV,EKA","IZM":"ADB","DFW":"DFW,DAL,FTW,ADS","BUE":"AEP,EZE","AEX":"AEX,ESF","FTW":"DFW,FTW,AFW","MUC":"MUC,AGB","PIT":"PIT,AGC","AGS":"AGS,DNL","CAK":"CAK,AKC","AMA":"AMA,TDW","DRO":"DRO,AMK","MRE":"MRE,HKR,KEU,ANA","ESK":"AOE","DEN":"DEN,APA,BJC","STO":"ARN,BMA,NYO","ATL":"ATL,FTY,PDK","AUW":"CWA,AUW","AVP":"AVP,WBW","MEL":"MEL,AVV,MEB","TUS":"TUS,AVW","LTS":"AXS","PHX":"PHX,SCF,AZA,DVT,MSC","MSC":"AZA,MSC","AZO":"AZO,BTL","SFY":"BDL,CEF,BAF","BPO":"BAR","PHL":"PHL,TTN,BBX,PNE","HFD":"BDL,HFD","ICT":"ICT,BEC","SEA":"SEA,PAE,BFI","MOB":"MOB,BFM","BFS":"BFS,BHD","MIL":"MXP,LIN,BGY,PMF","ELP":"ELP,BIF","BKG":"PLK,BKG","BKK":"DMK,BKK","CLE":"CLE,BKL,CGF","LAS":"LAS,VGT,HSH,BLD","BPT":"BPT,BMT","BOS":"BOS,PSM","SSI":"SSI,BQK","BRU":"BRU,CRL","EAP":"BSL,MLH","PAR":"CDG,ORY,BVA,LBG","WAS":"IAD,DCA,BWI,MTN","BWI":"BWI,MTN","BZE":"BZE,TZA","SAO":"GRU,VCP,CGH","JKT":"CGK,HLP","ROM":"FCO,CIA","SSM":"CIU","SAN":"SAN,MYF,CLD,SDM,SEE","TPA":"TPA,PIE,TPF,CLW,SPG","CMB":"CMB,RML","CMH":"CMH,OSU,LCK","BHZ":"CNF","CPH":"CPH,RKE","STL":"STL,SUS,CPS","MYR":"MYR,CRE","JAX":"JAX,CRG,NIP,VQQ","SPK":"CTS,OKD","CTU":"CTU,TFU","CVG":"CVG,LUK","NHA":"CXR","DAY":"DAY,MGY","DTT":"DTW,YIP,DET","DLH":"DLH,SUW","MOW":"SVO,VKO,DME,ZIA","CHI":"ORD,MDW,PWK,RFD,DPA","VPS":"VPS,DSI","DKR":"DSS","DUS":"DUS,NRN","DXB":"DXB,DWC","HOU":"IAH,HOU,IWS,EFD,DWH","TOV":"EIS","NQT":"EMA","MDE":"EOH,MDE","WDH":"WDH,ERS","ANK":"ESB","ZOO":"ESS","ETH":"ETM","NYC":"JFK,EWR,LGA,SWF","ZME":"EWR","FAT":"FAT,FCH","MSP":"MSP,STP,FCM,MIC","GCN":"FLG,GCN,VLE","FLL":"FLL,FXE","MIA":"MIA,FLL,OPF,FXE,TMB","NFL":"FLX","FMY":"RSW,FMY","TOP":"TOP,FOE","FRA":"FRA,HHN","FYV":"XNA,FYV,SPZ","GSP":"GSP,GMU,SPA,GDC","NOU":"GEA,NOU","GEG":"GEG,SFF","GEO":"GEO,OGL","RIO":"GIG,SDU","SEL":"ICN,GMP","LYS":"LYS,GNB","GNO":"GNB","SFQ":"GNY","ILE":"GRK,ILE","RTW":"GSV,RTW","UBS":"UBS,GTR","BAK":"GYD","YVA":"HAH","HAM":"HAM,LBC,XFW","HAR":"MDT,HAR","ALY":"HBE","LUL":"PIB,HBG","PDX":"PDX,HIO,TTD","JAN":"JAN,HKS","JNB":"JNB,HLA","TYO":"HND,NRT","JCN":"ICN","IEV":"KBP,IEV","THR":"THR,IKA","ORL":"MCO,SFB,ORL,ISM","ISN":"XWA,ISN","IST":"IST,SAW","OSA":"ITM,KIX,UKB","JDF":"IZA","SDQ":"SDQ,JBQ","JOG":"YIA,JOG","KCL":"KCQ,KCL,KCG","REK":"RKV,KEF","MES":"KNO","KUL":"KUL,SZB","LAX":"LAX,ONT,VNY","LON":"LHR,LGW,LTN,LCY,STN,SEN","SSR":"LNE,SSR","SDF":"SDF,LOU","SDZ":"LSI","MAF":"MAF,MDD","MKC":"MCI,MKC,OJC","MEX":"MEX,TLC","WCA":"MHC","SAC":"SMF,SAC,SCK,MHR","OMA":"OMA,MIQ","TIP":"MJI","DNM":"MJK","MMA":"MMX","MMY":"MMY,SHI","MOH":"MOH,MWS","NLP":"MQP","MSY":"MSY,NEW","NBO":"WIL,NBO","GAO":"NBW","NGO":"NGO,NKM","YAO":"NSI","SBY":"SBY,OCE","OCE":"SBY,OCE","OKC":"OKC,PWA","OSL":"OSL,TRF","BUH":"OTP","PTY":"PTY,PAC","BJS":"PEK,PKX","LFI":"PHF","ZWB":"PHF","PIP":"PIP,UGB","PSP":"PSP,UDD","SHA":"PVG,SHA","SFX":"PZO","ZRK":"RFD","SJC":"SJC,RHV","MJV":"RMU","MLW":"ROB","TUL":"TUL,RVS","SAT":"SAT,SSF","TJX":"SDM","MTS":"SHO","SJU":"SJU,SIG","SIN":"SIN,XSP","SLU":"UVF,SLU","STT":"STT,SPB","TCI":"TFS,TFN","TPE":"TPE,TSA","VCE":"VCE,TSF","ULY":"ULV","SRZ":"VVI","WHU":"WHA","ZYI":"WMT,ZYI","TWB":"WTB","YEA":"YEG","YTO":"YYZ,YTZ,YHM,YKF,YKZ","YMQ":"YUL,YMX","YVR":"YVR,YXX","RMO":"RMO,KIV"};
/* Latitud y longitud, en grados enteros y en el mismo orden que CIUDADES. Sirven para calcular cuánto dura la escala */
window.COORD='41.9,-87.7 32.7,-97.3 33.7,-84.4 51.5,-0.1 32.8,-96.8 39.7,-105 40.7,-74 50.1,8.7 41,28.9 38.9,-77 48.9,2.3 45,-93.3 52.4,4.9 42.3,-83 47.6,-122.3 29.8,-95.4 34.1,-118.2 38.6,-90.2 35.2,-80.8 37.8,-122.4 35.7,139.7 42.4,-71.1 40.7,-74.2 40.6,-74.3 -33.9,151.2 -23.5,-46.6 33.4,-112.1 36.2,-115.1 55.8,37.6 25.1,55.3 9,38.7 48.2,16.4 25.3,51.6 43.7,-79.4 -27.5,153 41.4,2.2 35.7,51.4 48.1,11.6 -6.2,106.8 23.1,113.2 13.8,100.5 50.9,4.3 -26.2,28 40.4,-3.7 28.5,-81.3 14.6,121 39.9,116.4 28.7,77.2 -17.5,-149.6 9,-79.5 47.4,8.6 31.2,121.5 -36.9,174.8 25.8,-80.2 40.8,-111.9 -1.3,36.8 -32,115.9 49.2,-123.1 4.6,-74.1 -37.8,145 19.4,-99.1 60.8,-161.8 41.9,12.5 45.5,-73.6 3.1,101.7 54,13 25,102.7 51.1,-114.1 61.2,-149.9 1.3,103.9 40,-75.2 22.5,114.1 53.5,-2.2 51.2,6.8 45.5,9.2 19.1,72.9 -9.4,147.2 59.3,18.1 -33.5,-70.6 -5.1,119.4 59.9,30.3 52.5,13.4 34.3,108.9 -12,-77 60.2,24.9 64.8,-147.7 51.5,-1 26.1,-80.2 -34.6,-58.4 30.1,31.2 42.3,-122.9 38,23.7 38.7,-9.1 46.2,6.1 55,82.9 22.3,114.2 52.2,21 21.2,-86.8 -9.4,159.9 21.5,39.2 45.5,-122.7 37.5,126.7 45.7,-111 13,77.6 30.7,104.1 24.5,54.4 37.6,127 -15.8,-47.9 -19.9,-43.9 41.2,-73.8 10.8,106.6 57.8,-152.4 23.6,58.4 32.7,-117.2 39.3,-76.6 27.7,85.3 -41.3,174.8 -8.1,-34.9 -43.5,172.6 34.7,135.5 -22.9,-43.2 17.4,78.5 55.6,12.7 -17.7,168.3 62,129.7 25,121.5 -7.2,112.8 21.3,-157.9 24.7,46.7 33.6,130.4 58.3,-134.4 -34.9,138.5 32.5,-117 36.2,-86.8 59.9,10.7 -16.9,145.8 62.5,-114.4 53.3,-6.2 20.7,-103.4 28,-82.5 1.3,173 29.7,106.6 48.8,9.2 -17.8,177.4 40.9,-74.1 22.6,88.4 40.4,-80 -8.7,115.2 44.5,11.3 13.1,80.3 33.6,-7.6 50.1,14.4 32.1,118.8 36,-78.9 30.6,114.3 52.5,-1.9 6.5,3.4 47.6,7.5 33.7,-117.9 46.5,6.6 51.5,7.5 56,-3.2 36.8,3 18.5,-66.1 6.9,79.8 66.9,-162.6 30.3,120.2 53.6,10 47.6,7.6 10.3,123.9 51.5,-2.6 -6.8,39.3 44.5,26.1 21,105.8 -16.5,-151.7 35.2,136.9 41.8,123.4 38.5,-121.5 45.7,4.8 39.6,2.7 6.3,-75.6 32.1,34.8 23,72.6 53.6,-113.5 43.3,5.4 64.5,-165.4 37.4,-121.9 55.4,-131.7 59,-158.5 25.1,-77.3 50.4,30.4 36.9,30.7 4.4,114 47.5,19 -33.9,18.4 26.3,127.8 -30,-51.2 -15.5,167.2 39.9,32.9 40.1,33 43.1,141.3 69.6,19 38.9,121.6 50.9,7 20.9,-156.5 49.9,-97.1 43.7,7.3 10.5,-66.9 36.7,-4.4 45.4,12.3 34.8,113.6 -15.6,-56.1 55.6,-133.1 40,-83 25.4,55.4 30.3,-97.7 26.7,-80 63.8,-68.5 42.5,-71.3 55.9,-4.3 28.2,113 49.6,6.1 29.4,48 -12.4,130.9 -18.1,178.4 67,-50.7 -1.2,174.7 -3.1,-60 25.7,-100.3 60.4,5.3 37.8,-122.3 47.8,13 67.3,14.4 9.1,7.5 23.7,90.4 51.6,-1.8 -16.7,-151.4 36.1,120.4 -19.3,146.8 56.9,60.6 32,35.9 3.6,98.7 41,-72.2 48.3,14.3 31.6,130.6 58.7,-156.7 39.1,117.2 40.7,-73.4 45.8,126.7 64.1,-21.9 0.1,32.4 56.9,24 59.9,17.6 48.2,15.6 45.4,-75.7 24.9,67.1 30.3,-81.7 43.3,76.9 26.6,-81.8 36.1,103.8 43.1,131.9 41.5,-81.7 39.8,-86.2 -26,32.6 51.5,5.4 26.6,106.7 55,-1.6 54,-1.1 -10.6,142.3 -22.3,166.5 30,-90.1 -13,-38.5 5.9,116.1 37.9,112.6 63.4,10.4 36.8,10.2 51.2,4.4 -17.8,-63.2 40.8,111.7 22.8,108.3 17.5,-88.2 -18.9,47.5 43.6,1.4 47.4,9.4 24.5,118.1 38.3,-0.5 38.3,-85.8 -7.8,110.4 41.3,-70.1 33.9,35.5 36.6,101.8 43.8,87.6 -10.2,123.6 26,50.5 47.6,-117.5 4.2,73.5 51.9,4.5 43,-87.9 -1.5,-48.5 35.1,129 -0.2,-78.5 36.7,117 31.6,120.3 39.1,-94.6 49.5,11.1 5.3,-4 72.8,-56.2 39.5,-0.4 35.9,128.6 62.8,-92.1 -3.7,128.2 -1.3,116.8 7.9,98.4 32.9,-80 26.4,50.1 -6.7,147 43.6,39.7 52.3,104.3 20,110.3 9.9,-84.1 34.2,-118.3 -25.4,-49.3 40.8,14.2 44.6,-63.6 -2.6,140.5 54.6,-5.9 -16.5,-68.2 -6.2,39.2 53.9,-166.5 43.7,-70.3 34.5,69.2 5.6,-0.2 45.8,-108.5 64.2,-51.7 64.7,-156.9 42.1,-72.6 1.6,110.3 45.4,11 70.7,-52.1 14.6,-90.5 -1.9,30.1 47.2,-1.6 41.3,-95.9 -17.4,-66.2 33.7,73 -35.3,149.1 28.7,115.9 -16.7,-151 36.3,59.6 41.8,-72.7 39.2,-84.5 22.1,113.6 52.4,9.7 29.9,121.5 47.3,11.4 3.4,-76.5 31.9,117.3 10.5,-61.3 44.8,-0.6 53.8,-1.5 28,120.7 29.6,52.5 55.2,-162.7 28.1,-15.4 18,-63.1 46.9,7.4 37.4,-6 55.5,-133.1 39.5,-119.8 42.7,-73.8 -3.7,-38.5 44.8,20.5 13.7,-89.2 57.7,12 -4.1,39.7 47,142.7 18.8,99 38.4,27.1 36.7,-119.8 -4.2,152.2 43.6,-116.2 43.9,125.3 70.7,-52.6 16.8,96.2 37.6,-77.5 32.1,-81.1 18.3,-65 38.5,106.3 36,-83.9 18.5,-69.9 65.6,-37.6 28.5,-16.3 32.2,-110.9 33.8,-116.5 29.4,-98.5 41.7,-0.9 18,102.6 36.9,-76.2 18.6,-68.4 -8.8,13.2 53.3,-60.3 34.4,-119.7 45,34.1 57.2,65.5 51.2,71.4 26,119.5 -2.2,-79.9 69.2,-51.1 36.6,-121.8 24.6,-81.8 24.9,118.6 54.4,18.6 60.7,17.1 18.2,109.5 35.1,-106.7 71.3,-156.8 41.4,-70.6 59.6,-151.5 53.9,27.6 37.5,15.1 34.1,-117.7 51.8,-1.3 37.9,-4.8 -8.1,156.8 26.9,75.8 -19.5,169.3 43.1,-89.4 37.7,-25.7 23.1,-82.4 51.4,-2.4 50.1,-92 33.5,126.5 -0.9,131.3 61.6,-159.5 45,39 26.2,91.7 50.1,19.9 35.3,-120.7 47.7,17.6 -4.7,55.5 15.2,120.6 22.3,113.6 41.9,-72.6 -4.3,15.3 65.6,-37.2 41.1,-8.6 21.2,-157.1 45.1,7.7 47,28.9 37.5,121.4 41.8,-71.4 42.7,23.3 40.7,-73.2 51.1,13.7 51.3,12.4 38,114.5 -5.9,144.2 35.1,-90 1.1,104 -0.1,34.8 44.5,-73.2 23.1,-109.7 38.1,13.4 35.5,-97.5 23.4,116.7 11.2,-60.7 54.7,25.3 9.9,76.3 -15.4,28.3 1.5,103.8 50.6,3.1 43.3,-2.9 43.1,-76.1 1.5,124.8 45.8,16 41.1,16.9 41.6,0.6 30.7,76.8 -20.3,57.6 68.3,-133.7 -25.5,31 32.7,51.7 56,92.9 0.8,127.3 15.6,32.5 18.5,73.9 24.5,39.6 -31.4,-64.2 34.9,33.6 49.2,16.7 6.1,1.2 61.2,73.4 39.8,-84.2 57.2,-2.2 48.4,-89.3 -16.1,167.4 38.9,1.4 49,8.4 41.8,86.1 29.6,91.1 28.3,84 26.8,80.9 59.4,-151.8 17.9,-62.8 12.7,-8 17.9,-88 43.5,-110.8 -0,109.3 31.5,74.3 21.8,-72.3 22.7,75.8 52,-0.8 40.6,22.9 54.7,56 58.1,-68.4 14.7,-17.4 14.8,-16.9 49.9,-119.5 40.9,-4.1 43.8,11.2 35.5,129.3 61.7,17.1 5.4,100.3 31.8,120 42.9,-78.9 39.4,-74.4 40.3,-76.9 27.3,-82.5 -20.3,-40.3 43,-85.7 -7,110.4 20.6,-105.2 48.6,7.7 44.3,-121.2 41.3,69.2 32.8,129.9 21.1,79.1 55.7,9.1 15.4,73.8 -3.3,114.6 38.7,-27.2 22,96.1 44.1,-123.1 -15.2,-147.6 -2.9,104.7 18.5,-77.9 70.7,23.7 42.4,-76.5 53.8,-2.7 2.3,111.8 40.8,-72.6 38.4,-122.7 40.6,-75.5 34.9,-82.4 39.2,-106.8 37.5,-122.3 -16.7,-49.3 53.2,50.1 -27.6,-48.5 -20.7,139.5 66.6,-145.3 47.1,15.4 60.5,15.4 51.6,4.8 63.9,-160.8 -20.9,55.5 50.9,-1.4 -4.3,55.7 41.6,-93.6 -18.1,-141 42.2,-71.2 27.2,56.3 -2.5,32.9 -42.9,147.3 32,120.9 34.7,-86.6 59.4,24.8 33.3,44.4 2,45.3 37.7,-98.8 -32.2,148.6 52.1,-106.6 48.4,-123.4 26.9,100.2 62.1,-163.2 13.5,144.8 40.7,109.8 12.2,109.2 33.5,-86.8 -28,153.4 -9.7,-35.7 51.6,6.2 70.2,-148.5 54,-2.8 41.7,-86.3 41.7,-4.7 46.9,-114 35.2,126.9 33.8,-118.2 47.6,-52.7 46.2,-119.1 4,9.7 19.3,-81.2 -18.7,146.6 40.1,-2.1 38,-78.5 21.2,81.6 34,-118.5 30.3,57.1 30.4,-84.3 37,-7.9 15.5,-88 29.1,105.5 50.2,-66.4 41,-72 25.6,85.1 26.1,-81.8 30.4,-86.5 14.9,-23.5 70.1,29.7 35,111 31.8,-106.5 46.8,23.6 -3.1,37.4 48,-122.2 10.4,-75.5 44.4,8.9 32.4,119.4 21.3,110.3 48.5,135.1 57.5,-154 57.9,-152.5 57.2,-153.3 51,-3.1 8.7,106.6 47.2,39.7 37.2,-93.3 55,73.4 65.3,-126.8 57.9,-152.9 28.2,129.3 37.3,-79.9 46.8,-71.2 43.1,-77.7 62.8,-164.5 -5.8,-35.2 61.2,-45.4 -2.3,34.8 41.7,44.8 35.6,-82.6 30.5,-87.2 16.5,-88.4 59,5.7 33.7,-78.9 53.4,-3 30.2,-85.7 7,100.5 62.7,-164.6 -39.5,176.9 -37.7,176.2 12.5,-70 53.4,-1.5 31.6,-8 59.8,-154.9 35.4,-119 55.8,49.1 32,-102.1 16.1,108.2 36,-94.2 41.1,-85.1 7.1,125.6 70.5,-22 62.5,-164.8 40.8,-74.5 -14.8,-64.9 29.3,120.1 -21.2,149.2 39.1,-108.6 22.6,120.3 38,-84.5 77.5,-69.2 44.2,43.1 41.1,80.3 61,69 57.1,-135.3 30.2,-92 41.8,140.7 20.3,85.8 63,-163.6 17.7,-64.7 61.5,-166.1 44.3,-88.4 36.2,-96 40,4 -41.3,173.3 42.1,-70.2 36.1,-79.8 35.1,118.3 40.8,140.7 56.3,-158.5 37.1,-113.6 35.4,132.8 -16.4,179.4 34,-81 3.2,113 11.6,37.4 -1.7,29.2 9.5,100 -45,168.7 42.6,-70.9 14.1,-87.2 -3.6,35.8 59.1,-156.9 25.3,110.3 60,-77.3 -18.9,-48.3 -41.4,147.1 12.4,-1.5 42,21.4 60.3,16 50.8,5.7 -3.6,143.6 33.9,-118.4 41.5,-90.5 29,-13.6 -5.5,150.4 19.6,-156 16.2,-61.5 60.7,-46 -17.8,31.1 61.8,-165.6 49.2,-57.4 26.4,-80.1 -10.2,142.2 25.9,-80.3 -2.1,106.1 31.2,29.9 40.8,-77.9 39,-1.9 -2.5,-44.3 21.1,-101.7 -34.8,-56.2 4.2,114.3 41.3,19.8 62.1,-163.7 29.7,-82.3 -7.1,-34.9 -32.9,151.8 60.9,-162.3 43.5,-112 52.4,16.9 11.9,75.6 35.9,14.5 35.6,-0.6 36.4,28.2 52,7.6 3.9,11.5 50.3,-4.8 5.3,115.2 24.8,-107.4 26.5,54 8.5,76.9 11.2,75.8 40.2,44.5 -4.1,137.1 37,35.3 37.3,-107.9 35.3,25.1 38,58.4 38.1,46.3 29.1,-111 46.2,7.4 -0.9,119.9 31.6,74.9 41.4,-75.7 50.4,-4.1 -15.8,128.7 -8.3,157.3 40.4,49.9 36.2,44 60.2,-162 33.8,132.8 60.6,-151.3 39,-3.9 25.1,104.9 29.1,110.5 34.1,74.8 18.5,-72.3 -18,122.2 45.1,136.6 43.5,-96.7 51.1,17 34.4,132.4 54.7,20.5 40.6,17.9 23,120.2 44.9,37.3 40.1,-76.3 -29.9,31 41.6,-88.1 45.5,-91.7 27.7,106.9 -11.6,43.3 -11.7,43.3 12.6,-81.7 60.1,16.2 39.6,109.8 53,-1.2 73,-85.2 61.3,17.1 9.6,41.9 39.3,-120.2 26.9,-82 -40.4,175.6 31.3,48.7 33.5,-111.9 -22.6,17.1 37.7,-97.3 43.7,10.4 60.9,-162.5 0.4,9.5 27.3,33.8 40.5,-89 -8.5,119.9 60.9,-162.5 25.3,83 32.3,-90.2 -45.9,170.5 50.3,19 51.6,-3 76.5,-68.8 42.3,69.6 17.1,-61.8 32.2,-80.8 38.3,140.9 -9.8,-139 58.6,16.2 30.5,-91.2 -25.5,-54.6 46.5,30.7 38.3,-75.1 38.3,-75.5 -8.9,-140.1 44.2,-76.5 36.1,-112.1 37.3,27.8 50.6,5.6 22,-159.5 -41.5,-72.9 -7.6,110.8 42.7,9.4 31.9,131.4 41,39.7 52,0.5 43.5,16.4 -33.9,25.6 53.2,-105.8 17,-88.2 -32.9,-60.6 -38.7,-62.3 4.9,31.6 20.9,106.7 33.5,133.5 -0.9,134.1 50.4,-4.7 -32.9,-68.8 61.8,-161.3 53.9,-122.8 44.1,-103.2 -22.5,-68.9 -0.9,100.4 -22.6,117.3 -20.9,167.2 61.7,50.8 18.7,105.7 3.4,173 -45.9,-67.5 -10.1,142.1 0.5,101.5 48.2,-114.3 40.7,-89.6 48,10.2 13.1,-59.6 -17.5,-149.8 30.7,111.3 33.4,-111.8 31.5,104.7 -13,28.6 55.1,-105.3 38.8,-104.8 33.4,120.1 -14,33.8 -12.8,45.3 60,-70 55.2,61.4 72.7,-78 46.6,14.3 43.6,51.2 -10.3,150.4 58.1,8 18.3,-65.3 46.6,13.9 36.7,-6.1 61.5,-165.6 41.9,8.7 62.2,-75.6 46.8,-100.8 -39.1,174.1 49.5,-2.6 42,-91.6 32.8,130.7 61.6,-72 17.7,83.2 -16.6,139.4 19.5,-70.7 -6.9,107.6 -16.4,-39.1 -10.9,-37.1 67,-146.4 -23.6,-70.4 -8.7,116.3 65.3,-166.5 59.6,150.8 59.7,-161.9 49.5,8.5 59.3,-105.8 32,112.1 65.2,-152.1 49.8,24 74.7,-94.8 13.7,79.4 38.5,-28.6 51,11 40.2,-75.3 41.3,-72.9 43,-71.5 35,-85.3 62.4,-77.9 -10.5,161.9 59.4,-151.7 71.2,-23.5 0.5,35.3 7.1,-73.1 41.5,-71.3 39.4,141.1 11,77 57.6,-157.6 -1.4,35.1 -1.6,35.2 49.2,-2.1 -20.4,149 -28.1,145.7 -5.2,145.8 -1.3,35 61,-69.6 59.5,-157.3 -20.4,-54.6 23.3,85.3 63.5,-162.3 -1.2,35 -34,22.5 -21.2,-47.8 64.9,-161.2 62.4,17.3 41.2,-71.6 64.3,-161.2 32.5,-93.8 63.5,-162 61.9,-162.1 -16.8,-180 63.8,-171.7 36,129.4 -10.1,143.1 36.8,28.8 61.9,-162.9 53.1,8.8 11.6,104.9 27.9,102.3 59.9,16.6 49.8,18.3 63.7,-170.5 27.1,43.5 52.9,-66.9 12.1,15 70,23.3 22,100.7 -13.9,167.6 -9.8,143.4 32.7,-16.9 46.9,-96.8 51.1,-93.7 -26.7,153.1 70.2,-151 -24.7,25.9 47.7,9.5 55.1,-162.3 18,-76.8 -5.1,-42.8 59.4,-151.9 65.2,-123.4 17.4,102.8 46.1,14.5 27.9,106.4 48.1,-1.7 -34.7,135.9 47.5,-111.4 43.6,3.9 42.6,18.1 -37.8,175.3 68.2,-135 31.9,54.4 23.3,77.4 28.3,-14 25.6,100.2 45.6,-89.4 -5.3,39.8 41.8,-94.1 -20.2,-70.1 69.5,-93.5 -8.5,140.4 69.7,30 44.8,-85.6 23.8,91.3 -16.8,179.3 -15.7,168.2 -26.9,-48.7 34.2,117.3 38,-87.6 25.4,97.4 -36.8,-73 28.6,-106.1 39.7,140.1 -1.2,136.1 44.8,-68.8 9.3,42.8 34.2,-77.9 26.8,83.4 40.9,-124.1 42.9,74.6 39.1,-77.2 -19.8,34.8 -25.3,-57.6 40,-0 68.5,-89.8 25.9,114.9 -2.9,25.9 -23.4,150.5 13.5,39.5 35.2,-101.8 5.7,-76.7 10.8,78.7 21.5,109.1 13.5,2.1 30.7,108.4 60.9,76.6 26.7,88.3 33.6,-101.9 23.1,114.4 52.2,-2.2 32.9,13.2 49.8,10 43.8,18.4 52.3,6.8 4.9,114.9 43,-81.2 17.7,-88 64.7,-155.5 5.8,118.1 19.7,-101.2 -15,-148.2 30.4,-9.6 17,54.1 65.3,-166.4 -25.9,139.4 -7,157 60.8,-78.2 -13.3,-176.2 -17.9,138.8 45.6,84.9 55.9,-61.1 -6.1,141.3 56.9,-158.6 -5.1,39.1 41.7,-70.3 60.9,-164.6 28.1,-80.6 21,-89.6 38.3,109.7 -25,31.6 -16.4,-152.2 40.9,9.5 -41.5,174 43.1,-70.8 -4.3,-56 8.1,98.9 11.9,122 -0.5,117.2 38.3,-81.6 11.9,108.4 -23.3,-51.2 66.9,-157.1 39.9,79.1 48,7.9 46.5,-81 39.5,76 23.6,119.6 54.9,-59.8 56.5,-132.4 21.9,-102.3 59.9,-163.1 4.8,-75.7 37.5,122.1 39,16.3 40.6,-122.4 66.1,-65.7 65.6,22.2 10.7,122.6 20.8,-156.9 6.4,2.4 58.4,15.6 14.6,-61.1 42.9,-106.3 25.4,81.8 30,122.2 18.2,42.5 4.9,115.4 54.1,-165.8 30.3,78 -2.2,34.2 24.3,124.2 33,112.5 11.6,43.1 66.9,-53.7 48.1,-77.8 -3.4,135.5 51.3,9.5 43,-83.7 26.2,-98.2 46.5,-84.3 47.1,51.9 24.5,118.4 47.2,7.4 46,9 10.6,-85.4 51.5,-3.2 52.2,6 34.6,119.2 17,81.8 67.1,-157.9 66.9,-156.9 25.5,-76.7 -25.4,142.7 32.6,110.8 16.5,80.6 60.7,15 49.2,-123.9 68.1,-151.7 64.5,-163 70.6,-160 70.5,-157.4 11.2,125 33.6,119 50.7,-120.3 60.5,-165.1 58.7,-157 16.3,-86.5 24.8,125.3 28.8,104.6 42.1,-80.1 11,-63.8 42.1,-76.8 53.1,-2.4 42.3,-83 -16.6,-143.7 35.2,33.5 9.9,126 30.7,-88 62.7,-159.6 24.8,93.9 -17.7,141.1 51.8,55.1 41.5,-74 26.2,119.9 69.1,-105.1 -15.8,35 38.3,-122.3 -21.5,-64.7 2.8,27.6 60,-162.9 -22.6,167.5 55.1,-59.2 37.4,-79.1 -19,-65.3 -41.1,-71.3 36.5,-82.4 25.1,99.2 3.2,172.8 43.6,-72.3 12.1,-86.3 67.7,-164.5 -15.1,39.3 24.1,120.7 55.5,-60.2 12.9,74.9 68.7,-52.9 12.2,119.9 49.1,-122.3 68.6,-95.9 31.2,-85.4 54.9,-2.9 42.1,-72.6 1.6,30.3 24.1,32.9 9.5,-13.7 37.8,-80.4 36.4,25.4 53.2,158.4 47.9,0.2 44.1,-69.1 59.5,-139.7 -24.4,139.5 43.5,-114.3 -8.1,-79 6.1,102.2 40.2,-74 37.1,37.4 68.6,14.9 66,-161.1 66.1,-162.7 67,-160.4 66.8,-161 64.6,-162.3 48.5,-123 37.1,79.9 61.1,-161 27.5,94.9 2.2,117.5 -15.9,168.2 15.3,75.1 6.9,158.2 -20.8,-49.4 -3.4,36.7 33.2,131.6 -9.6,143.8 53.4,83.8 39.7,-75.5 44.3,-74.1 37.6,-119 -11.6,160.2 21.2,72.8 62.9,-160.1 38.4,77.2 35.7,-105.9 -8.8,121.7 46.8,-92.2 3.7,115.5 39,-76.9 40.8,-96.7 64.7,-163.4 66.3,-128.6 -34.2,142.2 58,56.3 65.6,-168.1 58.5,-78.1 60.6,-165.3 34.7,112.5 46.1,-64.8 -15.3,167.9 -35,117.9 48.7,44.5 55.1,14.7 22.3,91.8 39.8,-89.6 -18.2,127.7 40.8,-74.3 39,-74.8 43.2,27.9 32.1,20.3 -9.3,142.2 32.5,-92.1 19.2,-96.1 6.3,99.8 50.3,127.5 58.7,-69.9 34.7,-92.3 31.7,-106.5 70.1,-143.7 44,-75.9 18.1,-16 16.4,102.8 -5.4,105.3 15.9,74.5 41.1,14.3 61.8,-156.6 39.1,-76.7 40.1,-80.3 -2.4,-54.7 65.7,-18.1 27.2,-80.3 37.3,49.6 47.2,27.6 10.2,104 41.5,15.5 32,44.3 -23.7,133.9 45.8,-84.6 64.7,-158.1 68.2,14.6 6.2,6.7 45.6,-94.2 10,105.8 52,5.9 60,-111.9 51.5,46 -14.3,-178.1 27.7,84.4 20.6,-100.4 -27.6,152 62.5,114 -3.1,152.6 -10.6,-51.6 61.2,7.1 19.7,-79.8 18.4,-64.5 18.4,-64.6 50.7,-1.9 68.3,-166.7 66.6,-160 67.6,-163 4.2,117.9 5,118.3 -37.8,140.8 22.3,73.2 36.9,27.3 37,-86.4 -11.7,27.5 0.4,173.9 -41.1,145.9 56.6,-76.6 49.2,119.7 -24.9,113.7 65.7,-156.4 43.5,-71.5 34.8,127.7 -1.4,34.9 -30.3,153.1 12.6,37.5 64.9,-125.6 -8.8,160.7 9.9,78.1 60.9,-161.2 -28,148.6 42,2.8 43.3,45.7 48.7,6.2 -23.4,144.2 -26.4,146.2 13.8,109.2 21.9,84 39.5,-78 66.3,14.1 41.4,-73.5 -9.9,144.1 74.6,-57.2 74.1,-57.1 5.5,7 -4.3,15.3 -1.5,33.8 44,-92.5 -24.7,31.5 53.4,14.6 48.1,17.1 48.7,-122.9 16.5,107.6 50,36.3 29,111.7 -29.9,-71.2 -1,122.8 -33.3,149.1 30.4,-89.1 27.9,34.3 51.7,39.2 62.7,-160.2 41.4,-71.8 56.8,-133 60.5,22.3 39.6,19.9 57.5,-4.2 40.6,-3.2 -46.4,168.3 -6.1,145.4 41.8,-124.2 35.4,116.6 -29.6,30.4 47.5,-0.6 70.6,29.7 -3.2,40.1 36.4,136.5 26.5,87.3 67.6,-64 39.2,9.1 43.3,-73.6 -8.8,148.2 50.7,-3.5 60.5,-145.8 34.3,47.1 52.6,-1.1 -38.1,176.2 44.5,-88 -13.5,-72 11.9,-66.7 32.6,-115.5 38.2,140.4 -34.7,146.6 60.8,-115.8 54.1,12.1 -12.1,134.2 -39,-68.1 38.8,105.7 55.6,13 42.3,-71.8 30.5,47.8 -10,-67.8 -36.1,146.9 23.2,-106.4 -5.7,132.7 45.8,21.2 59.1,-160.3 43,144.4 29.2,-13.5 40.3,-79.4 66.3,-166.1 40.1,113.3 -2.6,150.8 52.2,6.9 -8.4,-74.6 8.4,-82.4 -26.6,144.3 -4,122.5 44.4,-68.2 0.5,25.2 55.7,-132.5 55.1,-131.6 8.5,124.6 1.3,97.6 51.4,-57.1 56.3,44 71,27.8 48.8,-122.5 69,33.1 -18.9,-159.8 35,138.4 49.2,7 44.8,-91.5 61.7,-157.2 47.7,-104.2 17.1,-96.7 43,47.5 25.3,98.5 -2.2,-56.1 -38,-57.6 -31.1,150.9 -10.2,-48.3 51.6,-3.9 9.7,118.7 -13.7,167.7 68.1,13.6 42.3,119 37.4,25.3 41.1,-81.5 -8.8,-63.9 -16.1,-142.4 44.5,-72.7 1.2,-77.3 41.6,-70.9 35.6,-120.7 31.3,-92.4 50.1,-5.5 13.9,-61 11.2,-74.2 27.7,86.7 63.1,7.7 -21.2,-159.8 43.3,-0.4 -38.7,178 60.9,-161.4 60.7,-161.8 59,-161.8 30.6,-96.3 32.4,48.4 55.9,-159.1 12.7,108 -12.2,136.8 71,26 66.1,76.6 34,71.6 35.3,-2.9 11.7,122.4 48.3,-101.3 59.3,-157.5 59.7,-157.3 59,-159.1 12.3,76.6 -32,141.5 19.8,105.8 59.1,-160.4 -13,40.5 38.4,-82.4 -2.7,107.6 -26.6,148.8 52.6,1.3 -5.5,122.6 28.7,121.3 16.7,-22.9 56.9,-154.2 24.3,109.4 60.2,-164.3 59.9,-164 68.8,16.5 56.5,-61.7 42.1,-75.9 -21.5,168 -20.7,166.6 42,-4.5 34.2,129.3 41.3,-72 43.8,-91.2 22.8,5.5 -16.3,167.9 32.1,114.1 38,-122 -33.7,115.3 50.8,-1.8 -20.3,118.6 40.9,-98.3 44.1,9.8 -18.2,125.6 37,-76.3 37,-76.3 37.3,-76.7 34.3,134.1 15.8,-86.8 -15.5,145.2 41.4,-73.1 57.1,9.8 -16.1,33.6 64.5,40.5 62.2,-159.8 61.5,-160.3 36.9,-111.5 51.8,107.6 59.3,-107.2 -51.6,-69.2 38,12.5 -9.8,160.8 12.2,-69 29,118.9 70.4,31.1 55.9,-133.7 37.8,-81.2 66.3,-145.8 32.7,128.8 19.7,-80 -17.8,25.9 59.3,-69.6 35.1,-77 34.6,133.9 52,113.5 -43.2,-65.3 26.7,114.3 42.6,-5.6 -4.8,11.9 4.4,-75.2 6.9,122.1 64.3,-96 61.1,-94.1 54.2,-58.4 51.5,9.9 46.5,11.3 42.3,-85.6 -20.7,143.1 30.3,130.5 30.8,106.1 72.2,-55.5 0.2,173.6 0.2,173.4 -24.9,152.3 42.5,-96.4 -2.3,40.9 -33.9,121.9 2.9,112.1 45.6,-84.8 40.1,-88.2 -4.1,-63.1 63.1,-117.3 38.5,43.4 -12.1,44.4 37.9,40.2 -53.2,-70.9 27.8,128.9 41.7,-83.6 1,120.8 47.3,124 -16.3,-145.6 9.3,123.3 6.7,-1.6 58.8,-158.6 37.9,-107.8 45.9,-66.7 42.8,93.5 35.6,45.4 18.3,-65.6 58.4,-135.7 50.6,36.6 -34.3,146.1 -27.1,-52.6 35.6,-77.4 23.5,-75.8 38.1,-122.6 33.5,-82 15.2,104.8 -15.3,-146.7 10.6,-71.6 4.8,115 36.4,6.6 45.4,11.9 20,42.6 4.1,-73.6 7.4,151.8 59.2,-135.4 41.2,-73.2 -35.1,147.4 -14,136.6 27.2,112.7 -14.1,-52.2 42.5,-73.2 -41.2,146.4 46.6,-112 21.5,-71.1 39.7,-106.8 46.4,-117 -39.9,144.1 35.9,-75.7 22.1,-101 42.9,-8.5 61.8,-157.3 -36.9,149.9 24.1,-110.3 -2.7,111.6 19.9,99.8 51.9,-8.5 -22.9,139.9 60.1,-45.2 39.2,-96.6 36.1,111.6 -31.4,152.9 -14.8,-39 70.5,-68.6 47.4,0.7 59.5,-135.3 -31.6,28.8 41.4,-72.1 73.2,-56 73.4,-56.1 8.7,167.7 -28,143.8 49.2,4 42.7,21.2 35.4,119.5 11,-74.8 1.9,172.9 65.2,-149.3 24.7,-81.1 -35.9,150.1 9.1,99.3 -5.5,-47.5 6.8,-58.2 48.4,-4.5 41.7,-73.9 36.9,-121.8 -1.5,-56.4 40.5,-106.8 49.5,-115.8 36.6,109.5 61.6,5 52.6,39.6 40.5,72.8 16.1,-88.8 9.6,44.1 32.7,74.9 -10.7,165.9 22.8,101 38.1,-117.2 51.2,-58.7 38.7,-75.4 38.9,-120 29.7,118.3 40.3,-74.7 66.6,-152.6 8.9,125.5 -23.4,-149.5 -18.9,169.3 32.6,-85.5 44.3,-74 27.5,83.4 40.8,-76.9 2.9,-75.3 -5.2,154.6 40.2,-111.7 -9.4,142.7 26.2,78.2 -33,27.9 -2.2,113.9 50.7,142.8 56.6,-169.6 39,-92.3 37.3,-120.5 36.8,-2.5 36.3,32.3 -0.8,29.7 59.1,-161.6 60.8,-161.4 60.7,-162 60.3,-162.7 42.3,-73.8 -20.7,141.7 57.8,-153.5 69.4,-81.8 -11.4,-58.8 -9.9,142.8 65.5,12.2 54.8,-1.6 5.3,-72.4 39.6,-80 37.8,-87.1 43.6,-73 37.2,-3.6 64.2,-76.5 62.4,-110.7 28.4,36.6 24.1,38 69.3,16.1 27.8,114.4 -20.1,148.9 -38.7,-72.6 58.3,-104.1 35.8,-5.8 37.9,139 58.5,-152.6 67.5,153.7 40.2,94.7 -25.3,152.8 -20.7,116.8 -28.4,21.3 40.9,-79.9 34.5,-112.5 -8.6,157.9 -26.5,31.3 34.9,-111.8 32.5,-85 34.6,105.7 33.8,10.9 36.8,11.9 77.8,-70.6 55.3,-77.8 45,-89.6 -9.9,142.2 44.6,38.1 40.7,141.4 65.3,-14.4 -22.5,-151.4 -22,35.3 16.9,42.6 -3.4,29.4 48.1,-103.6 12.1,-61.7 33.9,130.9 -4.1,138.9 -10.2,142.8 -16.7,-43.9 -40,148 23,113.1 76,-65.1 37.7,-88.9 41.5,9.1 46.6,0.3 27.5,52.6 -11.3,159.8 67,-126.1 46.1,-118.3 68.8,-81.2 38.7,35.5 -23.4,-51.9 60.5,-164.7 21.3,40.4 33.4,-104.5 -24.8,-65.4 63.3,-143 -15.8,-140.9 27.9,99.5 -14.4,-146 34.6,-120.1 25.7,32.6 70.9,29.1 56.5,85 60.9,-46.1 23.2,80 51.4,-55.6 28.7,-17.8 50.5,-104.6 43.1,-124.4 7.1,171.4 64.1,-139.4 58.7,-66 27.5,41.7 8.4,48.5 -6.3,144.2 63,-155.6 43.1,-79.1 35.6,-117.8 0,37.1 0.6,37.5 34.2,-79.8 35.2,-97.4 51.1,-1.3 6.9,80.6 29.2,-81 -54.8,-68.3 65.8,13.2 35,126.5 24.2,55.8 27.3,105.3 0.9,173 2,173.3 -0.7,174.3 32.4,-86.3 20,41.5 33.4,-91.1 -5.3,141.2 -8.6,122.2 45.9,-89.2 7.9,-72.5 30.2,71.5 26.5,-77.1 51.8,-94 44.9,82.1 37.1,-94.5 64.9,-157.7 40.3,-78.3 42.8,-1.6 27.4,97.4 27.4,89.4 -2.5,112.9 20.1,92.9 14.1,98.2 24.5,98.6 36.6,53.1 34.8,-96.7 43.2,-75.5 40,53 42.9,129.5 -9.4,-40.5 23.5,87.3 45,3.9 -17.9,15.9 50.7,-127.4 31.2,107.5 43.4,-124.2 35.4,133.3 -5.4,-49.1 53.1,-93.3 28.3,130 42.3,-89.1 37.7,-122.1 -17.9,25.8 41.7,-74.7 36.8,54.4 59.1,37.9 10.5,-73.3 39.4,-84.6 64.6,18.7 26.2,85.9 -8.5,118.7 -26.3,-48.8 39.9,41.3 47.8,7.3 -29.3,27.5 44,81.5 43.2,-86.2 9.2,18.4 27.5,-99.5 53.7,91.4 65.1,57.2 44.3,-69.8 27.4,128.6 42.9,-73.9 46.9,-98.7 62.7,7.2 20.1,73.9 44.9,-123 66,-154.3 62.9,17.8 43,-88.2 58.1,-135.4 39.8,-89 48.4,10 41.9,-71.4 -27.5,-59 -9.1,143.2 -12.6,-69.2 3.8,8.8 40.7,14.8 -28.8,114.6 38.5,-28.4 12,8.5 63.7,66.7 54.2,-4.5 38.1,15.7 61,14.5 34.5,-82.7 57,-154.1 41.6,-71.5 29.4,113.1 3.3,117.6 34.5,-93.1 -1.8,110 -30,148.1 -23.4,119.7 58.2,-6.4 39.9,25.2 36.5,36.2 6.3,-10.8 -14.9,-40.8 -10.7,152.7 39.2,-78.2 5.6,95.3 0.5,-76.5 40.6,-74.2 3.1,35.6 9.3,-82.2 37.8,20.9 34.1,-117.8 -15.3,29.6 62.2,6.1 59,-3 33.3,-118.3 -8.5,151.1 66.5,66.6 47.8,88.1 38.2,48.3 44.7,-73.5 38.5,-78.6 56.2,-120.9 9.3,13.4 -18,-70.3 25.3,-76.3 44.3,86 39.5,-31.1 50.3,57.2 -20,23.4 66,12.6 61.9,-158.1 50.2,-60.7 46.5,-87.4 65.6,19.2 27.5,-109.9 38.5,-90 67.7,24.9 -0.6,30.6 30.3,109.5 12.7,101 6.3,81.2 66.7,-143.7 39,-76.5 -23.2,118.8 -20.8,144.2 56.1,47.3 30.2,67 29.5,60.9 48.5,-81.3 -13.3,48.3 39.2,-86.5 55.3,86.1 69.4,87.4 35,135.8 39.8,98.3 47.5,9.7 43.6,122.3 36.1,-80.2 46.7,-117.2 32.4,105.8 -19.7,63.4 62.5,6.2 45.3,-66.1 39.3,-80.3 42.6,-114.5 42.5,27.5 8.5,-13.2 21.4,92 35.1,-78.9 5.3,163 16.8,-93.1 65.8,-144.1 65.5,-150.2 66.4,-147.4 46.6,125 19,-98.2 42,-70.7 -16.3,168.3 21.3,99.6 42.8,-71.5 37.6,-109.5 -26.8,-65.2 49.7,-124.9 -17.6,-142.6 46.3,48 53.5,-55.8 -23.9,29.5 19.9,102.1 -28.8,32 60,13.7 35,-120.4 34,-83.4 -15.4,167.7 43.2,-71.5 10.7,123 44.5,18.7 -50.3,-72.3 -14.3,167.5 34.8,32.4 42.7,-84.6 -7.2,-35.9 -1.8,-55.9 59.4,-154.8 60.2,-154.3 64.5,11.5 32.9,115.8 -30.7,121.5 0.5,123.1 -17.7,139.5 26.5,88.1 26.7,85.9 28.1,81.6 27.2,85 38.5,-107.9 35.5,27.2 36.6,114.5 4.8,7 45.7,12.2 -28.1,117.8 4,114.9 50.4,80.3 -9.4,119.2 44.6,-69.6 37.3,-89.5 26.6,74.9 38.5,-106.9 41.1,-78.8 40.6,-79.2 34.5,-114.3 -2.7,141.3 63,-156.1 -9.7,120.3 5.8,36.5 -15.5,141.7 -28.7,24.8 37.1,-84.1 24.3,116.1 55.6,38.1 53.5,-64 0.2,30.1 -17.8,25.1 68.7,27.5 34.1,134.6 35.5,24 68.1,-145.5 42.4,18.7 36.3,-119.3 7.1,38.5 63.2,14.6 -24.7,31.5 43.9,-70 54.9,-163.4 11.7,92.8 -22.7,119.1 37.8,140.5 -35.2,173.9 27.3,103.7 4.5,-75.7 -11,-68.8 47.4,-120.3 66.9,-151.5 -3.4,116 36.5,-6.3 -13.4,141.7 42.3,42.7 -14.5,-146.3 65.5,72.5 44.2,-94 19.7,-155.1 57.2,-170.3 13.5,-16.6 40.5,-74.6 11.1,39.7 -33,137.6 40.8,-72.9 43.4,-70.8 29.3,117.2 -0.7,8.8 41.6,41.6 29,50.8 32.8,-83.6 64.9,11.2 47.1,-88.6 49.8,-94.5 65.7,24.6 -22.9,118.9 53.8,86.8 13.2,123.7 69.7,-163 39.3,-81.6 49.5,-119.6 42.3,-83.7 -31.6,159.1 44.7,-111.1 50,22 -16.8,-145.2 50.8,-0.1 40.3,-78.9 67.8,-115.1 20.9,-17 63.2,75.4 46.6,-120.5 49.8,-124.5 25.9,93.7 -25,-53.5 44.9,-74.9 40.4,-86.9 40.2,-85.4 37.4,-118.4 34.1,-118 -18.5,-136.4 34,-5 16.9,-89.9 31,41 30.5,117.1 -4.6,139.6 -18.5,-70.3 34.5,-117.2 34.1,-117.3 -22.5,119.1 25.9,-97.5 27.6,-80.4 58.1,-103.2 5.1,-75.5 33.2,130.3 34.5,-117.3 40.1,-80.7 -16.4,-144.4 41.7,-91.5 19.9,75.3 9.7,123.9 34.7,-112 52.2,0.1 35.5,12.6 7.9,-76.6 48.6,-93.4 30.3,48.3 41.8,-90.2 35.1,-118.4 37.7,-121.8 64.3,-158.7 -19.2,169.6 -19.5,170.2 33.9,-117.9 -13.2,-74.2 -35.7,174.3 36.7,67.1 39.6,-77.7 56.9,-154.2 57.1,-154.3 35.9,74.3 48.1,-98.9 45.6,13.8 32.3,-64.8 60.7,-135.1 19.8,74.5 -22.1,-51.4 23.4,104.3 34.2,132.2 -16,-140.1 30.2,-93.2 46.5,138.3 39.1,-28 70.1,25 23.9,100.1 -8.1,159.6 31.4,73.1 55.9,-133.2 76.4,-82.9 -10.9,142.4 61.5,23.8 -16.5,168.2 43.9,144.2 54.3,-2.7 -18.8,-138.8 20.9,101.4 37.5,118.5 38,-100.9 37.1,-88.6 8.6,81.2 -8.2,114.4 57.6,-154.5 57.6,-153.7 57.9,-153.4 66.5,-86.2 -30.5,151.7 67.6,-139.8 39.6,118.2 26.3,73 43.4,-84 39.7,67 22.8,-102.6 44.3,-105.5 44.8,-107 41.1,-80.6 42.4,-3.7 63,-154.4 3.5,72.8 47.7,86.9 42.1,-78.4 14,108 33.2,-87.6 -7.6,158.7 38.6,-109.5 60.3,-1.3 -23.8,151.3 42.6,-83.3 -8,112.6 37.7,-113.1 -29.1,26.2 42.5,-94.2 43.2,-93.2 38.4,26.1 58.4,-152.2 42,-78.6 42.1,-86.5 42.6,-87.8 40.9,-90.4 42.8,-86.1 41.1,-87.9 41.5,-88.1 42.7,-89 41.7,-86.9 40.5,-90.7 42.7,-87.8 41.7,-89.7 41.5,-87.1 41.3,-89.1 41.7,82.9 -7.3,157.6 30.7,131 29.2,-82.1 -4.3,39.6 -27.4,-70.3 63.9,65 -11.9,-55.5 29.2,50.3 56.1,101.6 -14.5,132.3 -28.3,-52.4 38.7,41.5 38.6,-28 10.1,34.5 41,-5.7 42.4,19.3 25.3,60.6 40.9,-111.9 47.3,-122.4 16.9,-99.9 37.6,-121 54.5,-128.6 8.7,-75.9 -8.2,124.8 28.3,46.1 57,-133.9 25.5,-103.4 -23,14.5 64.2,-114 61.9,-121.4 64.1,-117.4 41.8,-85.4 37.8,27 44.2,-86.3 7.3,13.6 38.8,-77.5 8.2,34.6 18.4,-67.2 55.6,51.8 61.8,6.2 51.2,2.9 21.2,-157 25.8,-109 -12,135.7 -19.6,134.2 63.7,23 -3.7,-73.3 18.2,-67.1 52.4,-1.5 42.7,2.9 23.5,120.4 61.5,5.9 7.7,36.8 38.6,-76.1 70.5,22.2 -3.4,-64.7 40.3,-75.9 1.8,-78.8 18.1,-63.1 -8.8,121 45.8,24.1 34.3,62.2 24.8,92.8 42.9,143.2 32.4,15.1 20.4,122 37.6,45.1 37.7,-85.9 38.2,-84.9 38.7,-87.7 39,-85.9 37.1,-84.6 19.8,-70.7 46,-112.5 -8.3,160.8 33.6,-117.2 -7.3,-64.8 23.7,92.7 35.8,10.8 38.3,-87 41.3,36.3 40.4,18.2 45.7,-118.8 -45.9,-71.7 37.1,25.2 36.6,127.5 24.6,73.7 -23.4,43.7 18.3,99.5 44.7,-75.5 15.4,108.7 58.2,-157.4 47.8,35.2 -10.8,-65.4 -10.2,-59.4 31.1,-97.7 59.6,-108.6 42.7,-71.2 -4.6,-81.3 24.9,91.9 -12.8,143.3 36.7,119.1 -2.9,-79 43.3,-93.6 66.1,-23.1 42.9,-112.4 -12.9,31.9 43.8,-88.5 52.1,4.3 46.9,9.5 40.7,-84.1 41,-83.6 39.4,-83.8 39.5,-84.4 39.8,-84.9 25.8,55.9 51.8,5.9 31.3,37.3 32.6,-117 28,-82.8 46.6,26.9 -33.3,-66.3 50,-125.2 44.5,3.5 64,-145.7 64,-144.7 62.8,-69.9 47.1,-104.7 48.2,-106.6 48.5,-109.7 48.1,-105.6 53.1,45 16.1,103.7 33.3,-93.2 22.3,70.8 52.9,-91.3 27.1,-82.5 36,106.3 16.5,-88.4 5.1,7.9 51.9,-2.2 56.3,10.7 37.8,-85.5 51.8,143.1 33.6,46.4 70.8,-51.6 -6.1,140.3 9.7,-85 17.5,47.1 62.9,27.7 19.1,-104.3 8.3,-62.7 8.4,-62.7 8.6,-71.7 40.1,-87.6 46.4,-94.2 64.6,143.2 69.8,20.9 -5.1,140.6 -16.8,168.2 56.3,9.2 -3.6,-80.5 -36.8,144.3 36.9,50.6 29.5,55.7 8.4,100 28,-81.9 9.7,80 51.2,51.4 36.2,-93.1 27.9,-0.3 37.2,38.8 41.3,-105.6 5.3,103.1 42.5,-92.3 26.4,80.3 16.7,98.6 13.4,-81.4 45.7,25.5 67.6,53 36.2,-121.1 44.5,-89.6 44.8,-87.4 39,20.8 34.3,-88.7 34.3,-83.8 38.9,-121.1 39.3,-120.7 38.5,-118.6 37.1,-120.8 37,-120.1 39.5,-118.8 37.5,-120 36.7,-121.7 44.9,13.8 49,-54.6 53.7,-78.3 34.4,-119.1 32.7,-103.2 35.2,128.1 51.4,6.8 57.8,-135.2 40.8,-115.8 -1.5,102.1 49.3,-117.7 48,122.7 38.4,-97.7 43.6,-119.1 16.1,-22.9 -20.4,148.6 46.2,-123.8 37.7,111.3 42.8,-72 41.6,-109.2 18.5,94.4 -1.6,103.6 59.4,5.3 -22.4,-41.8 46.3,-79.5 -6.1,143.7 -21.8,-41.3 43,-108.4 -1.4,176.5 -1.9,175.6 -2.5,176 61.6,-159.2 37,-100.9 -23.9,-147.7 -31.5,-68.5 29.2,-13.5 37.8,-0.8 32.5,74.5 47.6,26.2 21,-156.7 43.2,-123.3 19.2,110.5 19.2,110.6 6,80.3 34.2,-119.2 34.9,-116.9 33.7,-117 35.1,-118.2 34.6,-118.1 33.8,-118.3 34.7,-118.1 34.3,-90.3 40.6,-83.1 -2.6,176.8 -1.3,176 -1.4,174.9 61.4,63.6 36.6,-79.4 41.2,-77 40.8,114.9 38.8,-97.6 31.7,106.6 41.7,-86 -31.6,-60.7 45,42 46.1,122.1 64.6,16.7 -22.6,-152.8 34.7,-1.9 56,12.7 35.1,-114.6 39,88.2 -14.4,-145 66,60.2 43.5,145 -15.7,46.3 41,37.9 38,-79.8 -11.8,-75.5 52.7,-8.9 -25.6,-54.6 41.2,-112 34.8,135.6 -26.2,-58.2 65.8,15.1 38.8,139.9 20.5,-86.9 37.8,-100 63.3,-90.7 62.2,-92.6 49.7,-112.8 31.6,-94.7 15.5,-61.3 22.6,99.9 46.2,-63.1 2.2,99 38.7,39.2 44.9,-97.1 38.2,20.6 15.9,48.8 53.4,59 65.6,-144.8 64.8,-141.2 65,-150.6 66,-149.1 32.2,76.3 39.1,26.6 -2.5,28.9 45.8,-88.1 46.5,-84.3 46.1,-60.2 45.7,-87.1 8.1,123.8 53.8,-0.4 48.1,-123.4 44.5,-123.3 3.8,103.3 -23.1,-134.9 -27.9,32.3 36.7,137.2 32.7,-114.6 49.8,-92.8 67.1,20.7 40.6,-116.9 19.8,-72.2 44.4,-100.4 37.4,-122.1 27.7,54.3 42,-93.6 43.1,-94.2 40.8,-91.1 43.1,-92.7 42.1,-94.9 41.1,-94.4 42.5,-90.7 41.5,-90.6 40.4,-91.4 42.7,-93.2 42.3,-95.5 39.7,-90.2 40.2,-92.6 42,-92.9 41.4,-91 44,-91.6 41,-92.4 42.8,-94.7 39.8,-94.8 39.9,-91.4 -38.7,176.1 27.8,-97.4 50.1,-110.7 6.1,100.4 56.8,53.2 40.7,-99.1 -1.3,31.8 39.4,-77.4 41,-76 40.9,-77.8 17.5,44.1 -5.7,-78.8 18,-92.9 -12.3,49.3 11.3,49.2 -19.1,33.5 43.6,-6 37.5,105.2 -4.1,121.6 37.2,-80.4 53.8,-77.6 -14.3,50.2 16.7,74.2 28.7,57.7 17.5,106.6 40.5,-109.5 48.6,-93.4 26.2,-97.7 44.1,15.2 56.3,-133.6 36.2,138 22.4,-72.9 58.5,-117.1 44.9,-72.2 52.6,-94 53.7,-57 60.1,13 -17.9,36.9 15.8,-96.3 44.2,12 33.6,-116.1 52.1,-94.3 -29.5,149.8 37.1,26.8 -1.9,-55.5 32.4,-99.7 40,-105.2 36.2,113.1 -3.8,102.3 34.7,-87.7 38.2,85.5 25.6,91.9 35.2,-114.1 -17.1,168.4 7.7,81.7 50.7,-2 44.8,-117.8 45.3,-118.1 47.1,-119.3 44.9,-116.1 44,-117 46.3,-119.3 40.1,124.4 26.1,-98.3 -2.8,122 42.4,-71.5 35.4,-94.4 25,55.1 43.4,-72.3 38.8,-76.1 -18,-67.2 -28.9,121.3 -26.6,118.5 46.7,-68 43.5,-1.6 42.6,-76.2 -15.8,-146.7 28.5,117.9 38.3,-104.6 60,-154.8 59.8,-154.1 72.4,-55.5 -18.1,49.4 7.3,5.2 43,44.7 31.6,-91.4 -38,177 9.4,-0.8 7.1,-70.8 15.1,105.8 68.5,146.2 69.3,140 70,135.5 -4.2,-69.9 38.4,38.3 -17.4,-145.5 32.8,-109.7 29.5,35 34,-6.8 -16.6,168.2 64.1,-83.2 -3.2,116.2 36.6,-88.3 36.5,-87.4 36.6,-90 36.3,-88.3 36.8,-90.5 45.9,-89.7 44.3,-85.4 44.6,-88.8 44.7,-90.2 45.1,-87.6 44.1,-87.7 44,-88.5 43.8,-87.7 9.5,-7.6 40.1,-85.7 42.3,-85.2 38.5,-89.1 38.9,-89.4 41.6,-85.8 39.5,-87.4 42.2,-84.4 39.5,-88.3 38.3,-88.9 40.6,-85.7 40.5,-86.1 39,-89.1 34.3,-110 12.8,45 -5.9,29.2 22.2,-97.8 38.6,-92.2 45.8,3.1 34.2,77.6 -12.1,134.9 44,116 13.6,123.2 -19,-57.7 41.5,60.6 42.6,8.8 14.9,-24.5 13.8,9 10.2,-68 10,98.6 33.7,135.3 35.2,-2.9 54.3,48.4 52,4.7 30,40.2 -29.8,151.1 48.6,-68.2 37,-25.1 -18.8,169 34.3,-85.2 -0.5,-90.3 33.8,129.7 4.9,-52.3 -16.9,168.6 40.7,-114 -5.6,143.9 28.8,-97 27.3,91.6 59.3,-155.9 42.2,-8.6 35.5,134.2 -25,47 -30.3,149.8 65.7,150.9 34.6,-98.4 24,-104.7 45.3,131 57.5,-153.8 57.9,-153 23.6,-75.3 20.4,99.9 32.5,-94.7 37.3,40.7 -39.9,175.1 34.9,-81.9 -6.2,35.7 35.6,-88.8 -6.5,-76.4 56.2,15.3 29.5,108.8 23,70.2 27.7,109.2 37.9,32.5 63.1,21.6 -20.2,169.8 26.2,119.9 33.5,-80.9 49.8,73.1 36.6,-93.2 36.9,7.8 -14.9,141.6 5,119.8 39.7,106.8 -18.3,-137 20,-75.8 33.9,131.3 45.5,-123 46,-91.5 32.8,-104.4 25.1,34.9 15.3,38.9 10.6,14.3 51.1,-3 37.6,36.9 -3.8,39.8 -7.6,-72.7 39.2,-123.2 28.7,80.6 5.2,73.1 23.2,89.2 25.8,88.9 -28.9,153.6 67.6,33.7 56,-161.2 27.2,78 15.2,145.8 30.1,-94.1 58.2,-152.4 43.4,-3.8 36.7,-110.3 46.7,83 13.1,109.3 65.4,-52.9 57.5,-134.6 58,-136.2 7.6,99.6 54.9,8.3 -19.7,-47.9 33.6,-97.1 47.5,-122.2 45.5,-98.5 44.9,65.5 36,-86.5 60.9,-146.7 53.2,63.6 57.6,18.3 41,-117.7 -15.8,-145.2 26.5,-78.7 45.1,-83.4 60.1,64.8 23.2,99.3 47.4,-61.9 36.7,-108.2 17.4,104.8 -22.4,143 4.7,-6.6 43.5,5.4 42.2,-121.8 -21.1,-175.2 39.1,-121.6 -16.4,136.1 43.4,-8.4 49.5,-123.8 -5,32.8 39.5,-122.2 -2.6,-56.7 51.5,7 51.4,6.9 39.4,-75 43.2,-0 -15.2,168.1 47.5,-94.9 72.9,-55.6 31.9,5.3 -7.2,-39.3 26.4,117.8 2.8,-60.7 -29.4,148 44.6,129.6 39.9,-120.9 -21.2,-50.4 40.7,-82.8 40.8,-82.5 43,-82.4 26,-111.3 -7.8,35.7 -7.9,39.8 47,-122.9 8.2,-72.2 4.4,18.6 26.7,110.6 33.6,-114.6 33,-115.5 32.9,-111.8 33.1,-115.5 32.7,-115.5 33.4,-112.4 32.8,-115.6 37,-112.5 34.1,-116.1 -22.3,-49.1 -25.9,113.5 -25.8,113.7 52,85.9 9.5,-5.6 1.6,-75.6 7.4,3.9 -12.2,-45 18.8,100.8 37.3,-81.2 37,-82.6 37.1,-80.7 36.7,-82 31.6,65.7 -3.3,102.9 6.4,7.5 67.8,166.1 38.4,112.7 40.5,21.3 -29.4,-66.9 49.2,-0.4 45.4,141.7 44.9,4.9 31.1,-81.5 35.2,115.5 36.1,-119 40.4,71.8 -53.8,-67.7 -40.9,175 39.6,-110.8 18,-94.6 -14.8,-138.8 -8.5,117.4 38.5,68.8 36.7,-96 33.6,-92.8 37.7,-95.5 38.4,-96.2 36.3,-92.6 35.7,-95.4 34.9,-95.8 34.2,-92 36.6,-93.2 36.7,-97.1 37.3,-95.3 36.3,-94.1 37.2,-97 44.6,135.6 44.3,135.1 55.9,21.1 -28.5,-65.8 67.5,12.1 11.2,119.4 52.1,-2.7 40.6,8.3 29.7,-85 -10.3,166.3 37.9,41.1 23.7,-16 23.2,-81.2 -31.7,-60.5 44,145.9 45.1,147.8 52.2,-174.2 13.3,-61.2 -14.7,-57.5 17.3,-62.8 56.3,-94.7 35.9,-77.8 56.1,-133.1 -19.3,-138.8 39.7,-78.8 42.5,-79.3 38.9,-79.9 41.4,-79.8 42.1,-79.2 33.2,-92.7 4.6,101.1 -12.4,13.5 11.9,-15.6 44.4,-89.8 -6.2,155.6 35.2,-79.4 0.3,6.7 37,-89.2 69,18.6 37.8,-1.2 -11.6,-50.7 3.9,-67.9 28.8,83.7 6.2,-67.5 -22.2,-49.9 66,57.5 51.7,36.2 51.7,8.8 24.8,85 40,-74.8 14.9,-92.3 33.4,104.9 34.8,-77.4 22.6,110.1 36.1,-5.4 41.1,123 7.3,134.5 31.5,-100.4 -10.5,105.6 31.7,-89.1 32.4,-88.7 43.6,13.5 -18.9,-41.9 37.3,42.2 37.2,-98 35.7,-101.4 34.4,-103.2 38.4,-98.8 38.1,-97.9 26.6,101.7 63.2,64.4 -21.1,164.9 44.5,-109.1 11.8,41 39.7,43.1 26.2,36.5 -13.8,-171.8 8.5,4.5 49.6,117.4 43.6,112 32.9,59.2 -42.9,-71.3 37.6,61.8 53.8,-101.3 29.6,94.4 -9.9,-56.1 27.1,-13.2 22.3,31.6 53.6,143 -28.8,153.3 -19,178.2 22.4,-74 5.5,5.8 39.7,-31.1 42.1,-72.7 39.2,-75.6 42.9,-72.3 41.5,-74.2 43.3,-72.5 9.3,-75.3 47.4,-92.9 2.7,72.9 67.9,20.2 35.3,75.6 35.2,26.1 14.5,78.8 -17.8,-149.2 -2.1,146.9 20.5,45.2 41.3,-95.9 43.7,-94.5 40.7,-95 42.6,-95.2 43.1,-95.1 -12.7,-60.1 -5.9,142.9 -6.7,-69.9 31.6,-84.2 59.9,110.9 18.1,55.3 -8.6,125.6 44.1,-70.2 44.5,-72 44.2,-72.5 36.4,94.9 -16.4,167.8 -16.5,167.4 -12,96.8 57.5,-7.3 67.7,134.6 60.1,-148 46.8,130.3 55.2,-118.8 43.3,-2 -20.1,128 7.8,123.4 32.7,-96.3 28,-17.2 70.6,147.9 68.8,161.3 71.7,128.9 62.1,117.6 72,114.1 35.4,-80.6 -23.9,35.4 65.9,-37 65.9,-36.4 37,27 -15.5,-70.1 37.1,25.4 23.5,111.3 16.8,-25 30.3,112.2 21.5,-71.5 36.1,-97.1 55,-7.3 51.9,-2.1 -15.4,-146.3 38.9,-99.3 26.6,31.7 -36.6,-64.3 42.7,-110.9 41.3,-111 41.7,-111.8 42.8,-108.7 41.8,-107.2 41.5,-106.8 44.5,-103.9 44,-108 31.4,75.7 48.7,21.3 17.3,76.8 21.9,-82.8 63.3,118.3 43.4,-5.8 54.8,-101.9 55.3,-160.5 43.8,4.3 47.9,106.9 -8.9,33.5 8.8,78.1 -2.7,37.3 2.8,36.7 0,-51.1 -3.9,-32.4 7.4,-7.6 30.7,117.5 0.8,-77.6 60.7,114.9 32.3,-106.8 32.4,-104.2 27,128.4 16.8,100.3 27.8,118 -20.1,28.6 -10.3,40.2 37.5,-110.8 31.1,97.2 29.6,-95.6 58.5,49.3 -33.1,-64.3 39.9,119.6 17,8 -15.9,-52.3 20.9,-73.7 54.9,23.9 51.2,22.6 40.6,-98.4 42,-97.4 41.4,-97.4 42.5,-98.6 8.6,123.3 -12.5,-55.7 39.1,63.6 2.3,31.5 37.3,-107.1 -5.5,12.2 30.9,-6.9 54.8,-127.2 -40.2,-71.4 27.6,110 48.4,-71.1 -10.9,-62 70.5,-51.3 52.1,-122.1 24,121.6 -7,155.9 41.6,107.5 20.7,102 54.5,36.3 58.7,-111.1 10.1,-64.7 -10.8,162.5 63.8,20.3 -11,-66.1 -8.2,127.8 -3.8,126.7 37,14.6 41.9,-103.7 41.1,-100.8 19.1,82 33.5,48.4 49.7,-2.2 47.7,-116.8 46.9,-102.8 43.6,-93.4 46.6,-90.9 43.7,-93 46.5,-90.2 44.5,-95.1 44.3,-94.5 -24.2,-65.3 62.3,74.5 17.6,-101.6 -8,131.3 38.1,-92.6 38.9,-90.2 38.7,-93.2 37.8,-90.4 36.9,-89.6 37.7,-92.2 38.1,-91.8 48.8,-64.5 40.6,43.1 -8.9,161 -9.6,161.4 -8.2,157.7 -9.9,162 25.9,55 62.1,65.4 43.2,68.7 24.5,54.6 34.9,-88.5 36,-85.1 33.5,-90.2 34.1,-88 35.8,-90.7 35.6,-87 35,-89.8 35.7,-85.8 35.4,-86.2 33.5,-88.4 34.4,-89.5 5.9,-55.2 -13.3,35.2 21.4,103 -24.4,31 18.2,120.6 39.2,23.5 -8.6,120.5 71,-51.9 70.8,-53.7 36.5,26.4 27.3,88.6 41.6,120.5 48.2,-79 6.8,47.4 32.7,109 -32.1,133.7 42.8,-103 37.6,26.2 34.7,-82.8 36.2,133.2 22.7,-12.5 44.9,2.5 43.6,2.2 -44.4,171.2 33.1,107 35.3,-3.9 45.1,1.5 26.7,55.6 43.1,5.9 -2.9,132.3 -8.3,-36 -8,-38.3 54.3,-130.3 48.8,-123.6 48.9,-123.5 51.2,58.6 -1.9,136.2 40.6,-105.1 35.5,134.8 19.6,37.2 -23.5,148.2 37.5,-105.9 26.8,94.2 50.4,-5.1 -13.9,143.2 15,103.1 47.5,-92.5 -3.2,-52.2 -25.3,131 0.9,104.5 -42.7,171 55.7,-97.9 41.8,60 -1.7,-50.5 54.8,-66.8 47.2,138.7 27.8,-82.7 17,99.8 38.9,40.6 21.3,57.1 47.9,-97 7.7,-5 36.7,24.4 6.4,101.8 15.8,78 41,118 -11.4,-61.4 55.2,-132.8 56,-132.8 63.6,53.7 -2.9,-40.2 6,37.5 -41.3,174 32.8,-108.3 41.1,20.8 39.9,44 38,-120.4 19.4,-102.1 -21.2,27.5 49.8,-100 -29.2,-51.2 12.2,102.5 37.3,-108.6 35.5,-108.7 35.9,-106.3 47.3,-119.6 47,-123.9 46.1,-122.9 44.6,-124.1 47.6,-122.6 43.9,-121.4 -13.2,166.6 12.6,-16.3 46.3,44.3 53.9,-92.2 -0.9,-52.5 5,8.3 39.8,39.5 36.2,-119.3 44.3,23.8 43.5,43.6 52.3,77 37.7,-89.2 32,99.8 18,-66.6 43.4,-84.7 45,-84.7 44.3,-84.8 43.6,-84.8 -33.1,148.2 39.7,-121.8 40.8,-124.2 39.5,-121.6 40.2,-122.2 -3,120.2 27.2,31.2 26.2,-80.1 20.8,-156 20,-155.7 66.4,112.4 29.6,-90.7 37.6,44.3 39.9,-4 32.9,-84.9 55.5,65.3 62,-49.7 34,-117.4 -40.8,-63 48.1,-122.8 -20.7,140.5 40.8,25.9 40.3,21.8 48.5,35 59.8,5.5 42.9,71.4 37.6,-112.2 35,-110.7 38.4,-113 31.2,-82.4 32.5,-82.9 31.9,-85.1 31.1,-83.8 31.5,-83.5 30.8,-84 30.8,-83.3 7.2,124.2 16.8,-62.2 -28.6,-49 46.7,32.6 52.2,-128.1 40.5,-107.3 -0.2,-74.8 26,63 7,-71.9 41.8,-88.3 49.1,-117.7 43.3,21.9 33.3,-116.4 47,21.9 37,22.1 27,14.4 35,102.5 41.1,-104.8 64.7,177.5 18.6,-91.8 34.6,-79.7 34.2,-80.6 35.7,-81.3 34.4,-80.1 35.8,-80.9 -4.2,-69.9 12.2,-68.3 -3.7,133.8 40.9,24.4 28.3,-80.7 3.5,115.2 4,115.1 65.5,-39 21.5,-104.9 9.4,-82.5 22,82.1 -2.1,126 52.9,-168.9 35.7,-112.1 5.9,43.6 -1.5,-52.6 66,29.2 -5.9,22.4 57,41 43.9,4.9 31.6,-110.3 -9.1,124.9 -8.3,123 -10.5,123.4 24.6,9.5 -21.8,-43.4 1.7,98.8 21.3,0.9 47,89.5 -34.4,150.9 12,39 -5.3,123.6 33.3,-105.7 -5.8,134.2 -3.3,127.1 5.7,-77.3 41.1,1.2 33,97.1 39.5,-84.7 64.2,27.7 65.9,-37.8 29.1,79.5 21.6,69.6 29.6,43.5 54.2,45.2 39.5,-107.8 53.3,34.4 3.6,125.5 37.8,29.1 44.8,17.2 -2.5,28.9 32.3,50.9 37.2,-77.4 40.3,140.6 37.8,38.3 27.3,100.9 36.2,57.7 37.5,57.3 -0.5,39.6 11.6,122.8 -14.6,-145.2 30.4,50.8 38.6,45 36,-113.8 61.1,-146.3 24.6,-75.7 24.3,-75.4 12.5,124.6 34.7,10.8 31.7,38.7 35.2,-75.7 44.5,-71.2 44,-71 44.4,-71.6 44,-69.7 60.4,-166.2 49.2,-68.1 -22.9,-42 67.8,130.4 41.9,126.4 32.4,-81.8 42.5,-75.1 26.6,104.8 26.5,8.5 18.2,-63 42.8,-2.7 16.1,-86.9 4.9,-1.8 25.4,107.9 16.6,104.8 1.3,-70.2 42.9,89.2 19.3,-99.7 -16.5,-54.6 66.5,143.2 68.5,112.4 56,-160.6 41.1,-75.4 13.1,5.2 41.1,1.2 42.9,133.9 15.7,-88.6 41.7,125.9 -4.9,29.6 47.5,21.6 29.6,34.9 27.7,68.9 39.7,37 35.6,-5.4 60.4,134.5 66.8,123.4 -3.4,-57.7 -37.5,-72.4 38.6,34.7 36.8,81.8 25.4,49.6 -8.5,179.1 42.5,14.2 39.6,27 45.5,-123.8 61.8,34.3 57.9,114.2 -30.4,136.9 21.2,94.9 17.5,101.7 57.6,39.9 19.2,77.3 26.4,111.6 17.6,-63.2 6.3,5.6 20.9,-76.3 2.2,111.2 31.5,-97.1 34.2,-97.1 27.8,-98.1 32.8,-98.9 31.7,-99 30.7,-96.4 32.1,-96.5 29.4,-100.9 34.5,-98 29.6,-96.3 35.4,-99.4 32.4,-98.8 30.9,-102.9 29.3,-94.8 33.1,-96.1 29.7,-95 31.3,-94.7 34.7,-99.3 30.3,-104 32.8,-98.1 33.4,-98.8 31.4,-103.5 33.7,-95.6 31.8,-95.6 32.5,-92.6 32.2,-98.2 34,-98.5 31.1,-97.3 33.4,-94 32.4,-95.3 31,-104.8 36.4,-97.8 60.1,19.9 36.2,-94.1 10.5,7.4 26.5,86.7 28.6,81.6 62,-7 32.5,3.7 68,-162.9 33.3,104.2 17.6,121.7 42,35.2 -6.1,120.5 -4.9,122.6 9.8,125.5 -0.1,-67.1 6.1,125.2 -3.2,119.9 24.9,-76.2 -17.5,-39.7 18.5,-88.3 53.8,-1.8 10,105.1 57,-7.5 47.7,128.9 4,115.5 56.5,-6.9 28.9,100.1 10.6,103.5 -31.8,-52.3 -29.7,-53.8 56.9,14.8 35.4,26.9 44.4,7.5 -0.4,42.5 -27.4,-55.9 -4.6,-37.8 26.6,92.8 40.7,35.8 -2.7,118.9 -20.8,-51.7 58.2,-136.3 47.2,119.9 55.8,-6.2 -9.1,149.3 41.1,121.1 27.2,60.7 17.2,104.1 46.2,-1.1 57.8,28.3 -14.6,40.7 -5.2,-37.3 63.9,-152.3 26.6,37.9 54.7,-8.1 12.5,53.9 -17.8,-50.9 33.5,36.3 34,-84 12.6,100 3.9,108.4 -34.6,-68.3 27.3,87.2 40.7,122.2 12.4,-16.7 27.3,53.2 1.7,40.1 52.7,41.4 56.4,-133.6 56.7,12.9 26.9,107.9 -0.8,-89.4 23.9,106.6 3.3,114.8 22.4,-80 42,101 39.2,101.6 39.8,64.4 33.1,-16.3 2.6,-77.9 17.5,-63 55.5,8.6 12.1,124.6 45.2,-112.6 47.1,-109.4 46.4,-105.8 44.8,-108.4 45.2,-113.9 9.4,-84.2 -22.7,-41.9 -23,-44.3 52.5,-93 21.8,72.2 20.7,71 46.8,-71.3 -3.8,32.6 50.8,6.1 32.3,-109.8 0.7,128.3 -2,-54.1 12.4,123.6 42.2,139.5 -7.4,109.2 11.2,-4.3 20.1,-75.2 19.5,103.2 53.1,140.7 26.2,56.2 27.8,-17.9 27.2,94.1 -16.1,47 10.9,72.2 19.2,-103.7 15.9,-97.1 64.1,-141.9 62.1,-142 63,-141.9 32,77.1 32.5,80.1 -14.4,-67.5 29.4,107.7 16.9,121.8 50.4,124.1 38.1,128.6 69.7,170.3 17.9,19.1 46,-99.4 45.3,-95.6 48.7,-94.6 44.3,-96.8 47.8,-96.6 46.8,-95.8 46.3,-96.1 47.2,-93.5 44.4,-98.2 43.7,-98 43.6,-95 44.4,-95.8 43.6,-95.6 46.7,-92.1 48.1,-96.2 42.9,-97.4 31.1,109.9 -34.1,23.4 36.2,107.6 25.1,117 38,-97.3 39,-95.2 39.1,-95.6 29.2,88.9 -29,134.8 -21.6,115.1 57.8,108.1 -42.5,-73.8 28,73.3 38.5,102.2 -35,-55 53.2,-131.8 34.9,-81 48.3,-122.6 -28.6,122.4 -26.6,120.2 46.5,24.6 47.8,22.9 -21.6,121.2 -20.3,44.3 51.8,-176.6 -16.1,-146.4 42.5,59.6 65,25.5 36.2,-75.8 78.2,15.6 1.8,-76 2.9,105.8 1,-76.6 22.5,70.1 9.3,124.7 10.5,99.2 10,98.6 38.9,100.5 34,51.4 56.5,-3 45.5,119.6 45.8,137.7 37.9,41.9 -39.8,-73.2 43.2,44.8 7.1,-73.9 50.2,127.5 55.4,-5.6 26.9,70.9 36,126.7 37.4,127.9 46.2,80.9 35.7,-83.5 -6.8,108.3 52.2,-9.8 -4.9,-66.9 26.4,126.7 40.2,26.4 10.1,-69.4 10.6,-63.2 37.4,46.2 31,61.5 29.1,58.4 39.6,47.9 30.4,56 33.6,56.9 62.6,29.8 16.3,-0 28.5,53.6 30.7,51.6 7.7,8.5 9.2,105.2 20.7,96.8 5.5,10.4 49.2,-125.9 53.1,18 17.7,-89.9 3.2,115.4 22.9,97.7 2.3,128.4 18.1,100.1 53.3,-110 -21.1,-56.5 42.1,-102.9 36.4,-105.3 39.9,-105.1 39.4,-101.7 39.5,-107.3 40.4,-104.7 40.4,-99.4 38.1,-102.6 35.6,-105.2 40.8,-99.7 39.3,-106.3 40.2,-100.6 41.1,-103 40.6,-103.3 42.1,-104.2 56.8,105.8 40.3,69.6 34.7,131.8 7.1,40 44.1,12.6 39.7,20.9 37.8,30.6 14.4,-11.4 9.5,-75.6 22.5,-78.4 53.3,-4.3 45.3,14.4 39.4,30 31.7,6.1 27.5,90.8 15.5,36.4 58.8,-94.2 45.6,122.8 -27.1,-109.4 50,15.7 -41.8,171.6 18.4,-88.4 -29.8,-57.1 -18.6,-174 52.4,-126.8 44.3,-93.3 26.6,54.9 53.9,10.7 5.2,97.2 44.4,28.5 16.6,-24.3 -28.3,-54.3 58.8,-122.7 47.7,23.6 -43.9,-176.5 41,71.7 15.2,76.6 37.4,136.9 39.2,-119.8 42,78 25.7,-79.3 38.9,24.6 55.8,-120.2 -1.4,120.8 32.9,-86 33.6,-85.9 35.2,-85.6 34.7,-84.9 34,-86 34.2,-82.2 31.3,-89.3 28.8,-81.9 33,-85 31.2,-90.5 34,-83.7 53.3,69.4 4.1,96.1 45.2,141.2 32.4,-80.7 -0.5,-77 -23.2,117.7 1.4,99.4 39.4,-112.6 39.2,-114.9 38.8,-112.1 45.5,-122.4 19.7,57.7 32.8,-106 31.5,-109.6 31.3,-110.9 34.1,-106.9 25.9,-81.7 41,27.5 -30.1,145.9 30.3,-5.8 53,-122.5 12.4,98.6 48.4,-119.5 27.9,-81.8 27.4,-80.3 28,-81.7 26.8,-80.7 28.6,-80.8 28.2,-82.2 30.1,102 38.9,-7 26.2,109 35.5,-119.3 54,-132.1 46,-83.7 63.4,-20.3 -27.5,-58.8 27.2,2.5 31.4,118.4 21,107.1 -22,148 -9.4,-140.1 -30.9,30.4 4.6,96.8 50,82.6 6.9,79.9 7.9,80.8 45.8,1.3 44.8,136.3 40.3,29.7 56.8,124.9 -12.3,43.7 47.6,-65.7 16.8,-3 -12.2,26.4 34.6,-120.5 62.2,25.7 36.4,-105.6 67.5,64.1 26.2,105.9 37.4,24.9 35.3,-77.6 10.5,119.3 -14.3,126.6 -7.2,-48.2 3.3,19.8 23.2,-75.1 -27.8,23 40,-75.8 28.4,70.3 -29,167.9 36.1,10.4 42.3,-75.4 -16.7,128.4 40.2,-75.6 46.9,-68 46.1,-67.8 45.7,-68.7 11.2,122.1 -5.9,12.4 1.2,127.9 3.6,116.6 15.1,-23.2 -22,-63.7 -0.6,127.5 56.7,-111.4 30.2,-87.7 54.9,9.8 -36.2,149.1 6.2,-77.4 48.4,134.3 36.8,5.1 -32.6,149.6 43.1,12.4 52.1,20.6 65.6,-167.9 37.9,69.8 -6.8,-79.8 36.2,5.4 18.2,-73.8 -42.8,-65 68.9,-166.1 58.2,22.5 32.5,102.4 -9.9,-76.2 -1.6,13.6 8.6,16.1 70.7,-117.8 -6.1,-49.9 -6.3,31.1 51.7,94.5 40.8,43.8 -15.5,-145.5 36.1,29.6 -17.3,-138.4 28.1,95.4 -2.9,32.2 41.4,33.8 -21.3,55.5 24.5,44.4 30.9,75.9 24.4,56.7 36.2,23 -8.9,-139.6 -24.4,145.5 36.6,51.5 53.5,21 55.3,-133.2 55.5,-132.4 31.9,-4.4 2.4,-76.6 -24.4,150.5 25.1,62.3 7.7,28 -23.6,145.3 37.4,97.4 3.9,41.9 -44.7,169.2 21.4,-77.9 34.9,-1.3 -31.5,145.8 15.9,-61.3 48,-4.1 49.2,142.1 61.9,159.2 11.8,13.2 9.2,12.5 53.8,-8.9 33.1,139.8 66.5,25.7 43.4,83.2 5.8,103 -17.6,-71.3 58.4,-135.4 -15.4,49.7 24.2,23.2 18.1,-65.4 61.3,108 44.9,0.5 19.2,-69.5 48.5,126.2 -17.7,-179.3 -17.3,179.4 -17.2,-178.9 22.7,90.4 24.4,88.6 -1,-80.7 1,121.4 3.9,-77 2.6,-72.6 2.1,-74.8 31.9,12.3 -18.2,-178.8 19.6,5.8 38.2,21.4 65.4,52.1 8.3,-73.6 6.5,-71.7 43.8,142.4 31.6,-2.2 34.5,100.2 50.2,12.9 14.5,49.1 1.9,-157.5 37.3,67.3 -12.8,15.7 -14.9,13.5 15.3,-83.8 27.7,-8.1 17.1,-62.6 30.6,2.9 38.3,90.9 24,-74.5 11.5,-72.9 45.2,5.7 28,9.5 -14.2,-141.2 -25.1,-50.2 18.4,-69 -51.7,-72.5 4,126.7 19.8,-90.5 32.2,75.6 47.3,132.6 23.7,-99.1 16.6,-95.1 18,-102.2 28.7,-100.5 13.5,22.4 12.1,24.9 0.5,29.5 13.4,122 12.4,122 40.1,65.4 -27.5,-64.9 -12.5,177.1 -0.9,121.6 5.8,73.5 47.8,67.8 17.9,77.5 56.7,16.4 34.9,5.7 6.9,116.8 28,35.2 53.2,6.6 50.1,-123 40.8,72.3 -22.2,-54.8 23.7,-74.9 -10.7,35.6 25.7,55.8 45.9,133.7 -2.9,-41.8 33.5,6.8 39.8,30.5 12.4,121.1 31.3,69.4 35.6,6.2 0.4,33.2 -20.8,-138.5 51.8,19.5 64.8,21 29.4,71.7 21.3,70.2 -6.1,23.6 -17.7,-48.6 9.9,8.9 -16.4,-71.5 -40.6,-73.2 -51.8,-58.5 48.9,24.7 19.3,98 52.4,10.8 11.7,78.2 3.1,43.6 5.3,45.9 35.8,71.8 34.8,72.4 -5.2,-80.6 -9.3,-76 11.9,79.8 37.1,70.6 31,61.9 63.4,120.3 63.7,121.6 -33.6,120 32.4,62.1 36.7,68.9 36.2,1.3 25,-111.7 56.5,21 32.6,65.9 -11.2,28.9 23.2,94.1 -34.5,-58.6 47,32 20.4,104 49.9,-74.4 -22.2,114.1 20.5,-97.5 -0.7,73.2 19.4,56.5 9.5,138.1 41.5,31.8 -3.4,-80 45.6,5.9 47.5,9.6 9.5,31.7 19.7,96.1 31.5,-9.8 13.2,30.2 13.6,25.3 -31.9,152.5 32.5,130.2 -8.2,113.7 -7.1,113.9 -35.7,137.6 -6.2,-77.9 18.6,-74.1 2.8,117.4 -12.6,141.9 61.1,13.3 26.8,53.2 49.4,0.1 37.3,-6.9 29,-10.1 -11.8,19.9 -15.2,12.2 -9.7,20.4 -17.1,15.7 -27.8,-64.3 39.4,22.9 -16,-5.7 -33.4,149.6 -29.7,152.9 -7.4,20.8 22.8,-74.2 21.6,-81.5 -14.3,-170.7 44.4,143.4 -19,-169.9 39.2,45.4 0.8,112.9 0.1,111.5 67.2,23.4 46.8,-56.2 -15,22.7 21.6,101.9 51.9,15.5 56.5,-79.2 13.8,20.8 -15.3,-39.1 8.4,-80.2 28,-114.1 45.6,18.7 63.3,18.7 6.1,46.6 -17.5,140.8 38.7,29.4 38.8,48.9 47.8,-3.4 41,113.1 45.1,124.8 27.9,-110.9 -7.2,-78.5 -2.6,10 -0.5,166.9 1,35 -20.5,130.3 26.7,-77.3 33.9,8.1 62,14.4 29.3,0.2 21.3,-71.2 26,95.7 -15.8,-142.2 24.8,79.9 49.1,20.3 36.8,5.8 44.4,2.6 38.9,65.8 61.5,21.8 31.6,110.5 54.6,52.8 22.8,121.1 43.3,16.6 62.6,11.4 67.5,86.6 31.3,-113.5 37.7,100.5 25.9,54.5 33.8,2.9 35.4,8.1 53.9,14.1 33.1,6.1 37.8,68.8 31.4,27.2 33.9,10.1 34.4,8.8 35.3,47 33.7,1 65.8,88 47.1,5.5 47.3,-2.2 63.7,9.7 0,18.3 15.4,44.2 61.6,90 36.2,37.2 13.6,124.2 35.4,1.3 46.2,21.3 27.3,68.1 29.5,34.9 70.4,68.4 31.1,64.1 31.9,64.2 56.6,47.9 43.7,20.7 33.5,-0.3 45.5,10.2 -23.2,-46.9 31,28.4 29.8,50.3 -11.4,130.7 43.3,17.8 48.6,-58.6 49.2,28.5 50.6,137 55.4,10.4 16.6,-7.3 48.3,25.9 28.6,83.2 10.3,11.2 19.4,93.6 59.4,13.5 50.8,3.3 25.9,-97.5 27.5,-99.5 17.7,-88 30.8,-89.8 -2.5,133.4 -28,123.8 6.1,81.1 48.6,-3.8 -24.4,31.3 29.7,-91.3 27.4,86.1 7.6,-72 35.7,139.8 22.5,113.9';
/* Sin aviones regulares (estaciones de tren, helipuertos…): no salen en el mapa */
window.SINVUELOS='QYG XRE QLS XWS QYX POK QQY QGL UMD AGM GVX ODB QQX QGY RMO KYN XOU XPT BLE GLZ XQL CEJ TTY OBY XXU ABC USX CQM XYP XNE YGK WXF PCW QVL XYX FRU UWC QWU QYH QFB ZHI LUG QYP XXO XVC CAX LME CTJ FOG ZYM KHQ NSQ GDU ANE QEW OZL PZE PCI RNW QLP ZEU BZO UPK QPA JNN TUF IUI TQA RHE HIS SRK SVR JNS WNC QUL QSR UKY XGZ CDZ BSH KXN LCC HAG ZDT QNQ SAE GHV DUI GGA POQ KGQ ZWY UBW QXB AOQ VAF HFH KUZ SGG CHW OVI FNI IKE JUK NIQ XTJ IOQ TQI QGN BRF BQC AAH EMR XXW HEV BRZ XZJ ZYK';
/* Altura de cada ciudad en decenas de metros, para corregir la temperatura. Mismo orden */
window.ALTURA='18 20 34 2 14 164 6 11 4 1 4 26 1 19 6 3 10 15 27 3 4 4 2 2 6 77 37 61 16 2 240 19 1 9 3 5 118 52 2 2 1 3 177 66 5 1 5 23 4 2 43 1 4 2 131 168 3 7 258 2 224 0 5 22 6 2 190 104 2 2 1 0 5 4 13 1 2 2 56 1 1 4 42 15 3 13 5 2 3 2 42 8 7 40 11 6 11 1 5 1 2 4 147 91 50 1 4 114 87 20 1 1 1 2 4 130 3 1 1 0 1 52 1 1 13 0 1 2 61 0 1 6 10 17 3 1 25 2 155 4 1 42 25 1 0 1 24 3 7 1 3 20 2 12 2 15 1 26 4 45 10 7 11 1 1 0 1 1 28 4 2 2 8 1 41 2 5 1 17 3 153 2 6 61 3 0 2 0 3 0 19 6 1 10 2 11 5 1 87 94 3 4 3 6 1 24 2 89 2 0 10 19 2 24 2 16 2 1 4 4 7 26 1 3 1 24 0 2 56 2 2 44 1 48 2 11 0 2 2 28 76 3 1 27 1 2 1 2 14 4 115 1 2 26 7 1 1 78 1 152 4 20 25 7 2 109 5 2 3 3 2 0 0 80 2 2 1 43 105 9 1 127 15 68 1 2 14 11 1 4 228 86 9 8 53 1 1 20 2 2 285 3 1 29 30 5 - 1 4 0 1 7 3 0 1 4 3 42 1 113 19 92 1 6 10 1 378 1 2 3 180 3 95 0 4 5 1 7 - 154 154 2 32 254 58 57 2 19 98 3 27 3 6 2 59 76 2 6 2 5 1 154 4 12 5 55 2 1 138 5 2 12 65 1 2 5 31 12 10 1 83 21 8 3 7 1 2 112 28 2 1 6 76 15 20 21 17 2 3 7 2 2 25 8 36 2 1 1 1 0 1 1 0 0 151 0 2 4 22 4 31 7 12 1 44 38 27 1 4 10 41 2 1 2 4 6 22 7 12 52 11 4 2 28 0 9 19 24 2 2 -2 56 1 12 12 8 173 8 4 117 6 3 2 40 0 37 10 1 128 3 2 2 13 1 14 1 18 35 43 2 66 158 18 141 38 55 60 38 2 23 1 4 24 1 19 2 1 12 94 365 101 13 0 6 37 0 190 0 22 1 55 11 0 16 2 1 7 35 100 5 2 0 1 1 19 1 10 1 2 20 2 2 15 91 42 2 32 6 1 1 61 8 13 0 0 1 4 13 3 0 0 6 11 31 242 1 77 11 3 36 13 36 12 1 0 5 2 11 26 1 4 1 114 2 1 20 1 4 1 59 26 48 2 240 2 11 106 1 19 1 1 2 2 2 21 70 98 5 2 4 12 2 1 1 94 14 30 4 176 7 2 9 33 0 1 5 1 1 2 - 36 114 35 89 2 2 2 1 2 5 1 0 1 2 9 5 40 9 2 3 20 30 5 16 0 3 5 147 43 65 2 1 2 0 3 1 1 0 1 2 4 8 46 3 13 6 86 1 44 25 1 10 0 12 16 8 1 140 1 30 7 31 112 5 1 2 0 6 0 0 0 24 23 10 1 1 26 7 1 0 82 1 0 10 1 180 152 39 33 1 94 95 1 14 0 87 1 30 25 10 6 4 2 18 30 2 0 0 0 149 1 3 1 1 1 1 1 35 70 3 180 3 2 11 0 4 4 5 0 144 7 5 4 12 4 6 73 7 2 5 3 2 1 100 190 3 200 6 22 140 20 49 1 24 24 1 5 1 -2 43 0 3 0 63 119 17 159 3 1 1 43 12 2 0 2 2 1 12 2 19 35 87 1 3 1 9 131 5 0 0 120 177 0 3 2 38 166 40 1 0 1 1 25 6 0 9 10 2 28 2 1 52 7 1 5 2 1 2 18 3 0 1 84 8 210 5 7 59 1 10 0 1 4 7 1 6 43 1 4 2 52 1 6 2 0 85 1 58 99 228 1 58 4 15 1 1 6 4 2 90 16 60 1 45 6 38 47 131 36 184 0 106 2 2 23 0 45 2 1 1 1 49 5 1 1 4 52 6 8 25 1 11 2 1 21 71 0 1 17 28 11 0 7 0 10 22 7 6 28 10 16 1 19 11 2 8 21 0 1 1 30 210 101 -1 8 42 1 151 163 1 12 19 0 186 0 4 59 64 1 162 23 55 1 3 0 0 5 3 8 91 1 0 1 2 6 2 2 156 6 21 1 71 59 30 6 54 1 1 28 28 36 1 1 101 40 1 6 9 3 17 18 30 56 4 3 101 6 1 4 0 122 52 29 198 47 6 29 2 1 1 1 18 2 1 62 1 4 12 15 4 144 1 1 1 165 1 8 1 77 15 1 11 4 0 12 46 1 207 112 3 8 2 21 10 5 15 98 2 3 2 20 51 2 1 25 0 9 1 192 0 3 1 1 5 39 0 11 5 37 0 4 0 2 1 1 1 1 106 28 4 1 1 1 1 1 1 2 20 148 60 3 110 28 27 128 3 2 3 188 0 144 1 16 17 0 2 1 49 1 6 0 156 10 0 223 1 0 66 121 2 13 1 29 34 1 16 23 4 19 -2 8 45 28 15 2 2 0 3 2 4 1 13 25 5 16 2 68 0 1 1 1 1 41 1 1 1 4 32 20 2 26 6 19 0 12 1 1 2 78 1 12 5 7 - 104 1 187 76 1 9 1 20 280 84 47 168 1 18 11 0 43 9 0 3 0 1 11 0 10 3 3 126 10 1 63 24 2 6 1 4 9 162 3 1 1 84 0 0 0 1 0 0 2 137 1 11 1 2 62 29 50 142 1 16 20 4 47 240 2 2 2 124 214 3 22 106 2 37 3 3 6 15 6 1 1 13 3 47 1 4 2 2 18 42 12 0 8 12 1 3 2 1 13 1 10 112 1 15 1 17 10 77 7 7 6 36 5 0 1 0 7 1 7 4 58 18 3 - 5 32 0 2 20 8 36 21 183 60 35 4 23 0 2 2 24 2 0 0 2 1 1 4 5 1 16 126 1 3 2 62 1 5 15 1 151 1 220 2 2 14 0 20 8 13 21 19 30 1 22 14 4 13 9 - - 7 28 115 31 33 2 16 2 1 13 4 3 2 87 1 1 15 4 2 1 2 1 2 72 1 157 1 4 64 4 0 1 1 7 0 4 11 11 5 4 139 6 29 18 331 1 0 32 15 15 2 2 28 166 1 16 0 15 16 0 1 10 1 1 1 31 0 105 1 4 16 5 20 0 2 40 4 1 1 1 0 14 4 2 8 0 2 20 24 6 59 157 -1 194 2 1 38 27 2 2 19 1 57 1 30 9 0 22 257 2 23 3 3 36 1 285 0 37 22 1 0 0 0 11 14 0 46 5 0 4 34 1 0 49 4 6 0 76 32 0 0 5 18 1 30 2 2 1 5 0 10 0 0 0 1 27 4 2 74 1 0 20 137 2 9 2 1 2 0 57 0 12 1 1 3 2 1 1 11 1 14 1 1 1 133 54 22 0 1 0 4 8 3 0 74 13 0 0 97 3 1 0 69 1 25 84 1 105 1 1 0 1 15 26 24 22 174 29 - 0 1 2 36 1 1 1 21 23 4 26 171 2 67 4 14 19 33 15 0 1 27 3 268 11 78 85 2 1 16 13 67 2 2 1 4 12 1 7 0 57 2 117 50 0 3 1 20 11 10 46 30 3 124 0 202 22 5 1 189 26 18 0 3 2 40 1 16 - 32 49 1 1 3 5 2 69 3 0 0 0 13 9 60 2 2 1 10 0 0 1 13 0 5 6 1 4 206 95 96 1 16 99 1 126 36 26 133 185 1 2 190 13 7 12 1 9 1 22 55 11 14 42 3 139 0 22 5 2 15 13 22 6 2 2 116 1 0 0 0 3 13 - 0 35 4 1 5 43 28 12 20 69 0 16 77 1 0 10 16 10 48 2 0 3 2 113 1 2 81 32 164 0 63 132 8 115 3 4 - 2 37 1 4 4 3 21 2 2 81 57 26 6 149 1 69 12 0 0 13 8 12 1 2 24 29 0 105 56 1 167 109 105 50 0 406 0 19 9 1 12 8 42 1 2 58 0 1 42 2 100 46 159 10 19 75 195 90 4 36 6 131 1 1 2 2 28 147 0 0 0 8 218 5 50 2 50 30 13 0 32 51 31 4 43 46 43 227 0 0 2 88 4 31 14 0 18 38 10 64 108 2 29 2 1 10 27 13 22 3 96 46 14 14 16 19 22 6 2 1 191 24 155 79 19 36 13 25 6 4 12 8 43 0 59 6 12 0 25 2 21 48 -1 4 1 19 3 5 2 87 48 2 34 11 16 24 0 1 4 3 18 0 14 54 1 6 126 3 88 40 22 1 26 1 50 0 1 33 86 1 0 1 1 1 89 135 4 30 70 20 57 3 47 3 21 95 1 7 1 20 38 4 16 18 142 45 2 5 16 2 74 33 14 168 138 30 12 24 11 13 5 164 40 18 28 71 52 16 0 3 31 114 4 4 0 3 14 54 18 12 10 15 217 2 7 79 5 187 44 6 0 -1 1 132 30 1 15 7 23 2 9 1 22 20 46 8 26 51 3 2 8 8 3 39 1 1 9 8 15 14 178 2 6 2 1 43 184 20 8 3 11 44 235 43 40 23 0 12 3 140 2 122 38 8 14 37 99 99 12 0 2 61 0 11 170 33 38 2 1 4 58 8 7 197 139 20 20 20 1 2 2 15 0 1 24 3 4 0 2 188 2 1 10 5 0 1 1 12 0 21 33 2 69 23 1 0 20 36 27 1 203 21 0 3 36 0 2 11 32 4 15 79 7 22 29 126 9 - 41 13 56 2 89 8 90 32 56 2 1 41 214 0 83 21 1 20 59 1 102 1 1 3 34 1 18 121 15 3 1 64 5 280 1 36 17 1 0 147 44 2 0 63 52 46 126 0 0 1 1 15 1 148 3 19 8 25 3 11 38 2 6 0 55 1 87 10 1 2 1 1 21 0 105 25 1 24 18 70 248 139 115 27 86 13 - 47 44 76 7 0 123 10 2 29 45 178 140 34 35 1 0 44 18 18 24 19 21 17 26 19 22 19 20 25 18 105 1 22 2 3 38 3 38 3 44 11 69 142 71 153 82 5 2 134 7 2 3 7 3 90 36 1 112 1 42 13 21 28 0 21 113 9 44 1 13 6 1 2 2 3 36 1 11 3 9 4 4 3 172 1 2 6 8 0 17 121 41 93 2 4 1 2 135 22 15 14 18 30 3 169 5 34 6 108 2 15 6 5 33 52 43 5 56 1 24 9 1 1 6 14 19 25 27 2 1 3 3 3 248 39 0 136 54 24 0 60 27 24 31 20 30 0 2 50 15 2 16 73 6 72 36 37 1 63 64 77 61 14 15 11 14 29 1 174 1 4 2 3 20 1 140 0 3 9 73 9 1 1 1 11 19 36 49 0 51 2 4 0 22 2 174 1 6 1 3 32 26 53 219 2 26 14 21 1 53 1 10 33 19 1 9 38 38 158 132 4 9 122 59 2 1 14 8 9 110 3 4 4 155 5 44 32 46 126 4 2 1 118 31 195 0 2 2 1 21 173 1 151 1 1 1 2 87 12 65 6 3 25 36 6 15 2 1 1 2 62 49 84 82 3 72 5 30 1 0 1 11 16 16 74 38 38 23 2 59 30 35 2 55 1 17 88 1 5 3 2 1 69 338 0 18 132 2 7 49 0 1 77 0 0 91 10 48 104 1 127 106 53 41 65 33 29 29 9 9 136 1 163 34 19 1 18 1 0 2 7 1 1 1 1 4 39 36 138 1 45 1 82 29 36 19 34 38 40 19 18 17 35 38 19 30 29 18 20 20 37 28 17 40 1 67 1 16 66 115 9 50 24 131 73 1 6 1 71 12 123 0 63 17 1 56 79 1 163 34 2 0 8 59 1 33 21 32 1 10 1 23 4 -4 32 21 10 3 52 163 94 2 15 125 151 102 13 2 1 105 84 32 153 66 11 1 4 56 7 14 5 15 1 388 38 52 14 4 34 1 8 143 8 3 - 1 35 68 8 1 20 13 10 4 41 5 8 96 - 89 5 5 1 0 0 16 14 9 16 12 49 40 25 39 18 19 24 19 43 28 25 15 19 24 15 28 22 16 25 25 16 193 1 79 3 20 41 350 2 98 0 15 9 0 10 46 55 3 1 2 18 0 56 59 8 22 19 19 4 10 1 19 131 173 4 117 2 9 1 3 21 4 34 188 22 46 2 3 40 12 106 2 25 112 13 27 0 58 1 26 103 1 34 5 8 54 24 0 1 0 110 0 3 1 6 36 104 2 233 41 2 56 3 20 19 18 1 2 4 1 39 0 17 21 1 12 0 172 55 1 - 2 9 3 1 77 23 1 40 13 17 3 17 2 132 1 1 18 6 165 7 161 15 19 1 20 125 0 2 4 2 1 119 4 2 8 4 1 37 21 42 0 14 41 27 8 15 25 105 39 36 38 18 1 162 2 1 12 35 32 8 -3 42 -5 0 29 -2 152 61 53 1 4 28 36 56 18 47 20 78 75 63 64 101 14 19 20 79 64 49 2 1 13 0 5 14 58 1 8 170 2 0 1 77 22 6 30 35 20 19 22 7 28 32 28 42 35 17 21 0 54 0 4 6 2 1 - 57 1 1 8 4 30 6 80 42 0 14 3 2 0 19 19 60 31 42 8 4 1 1 31 1 16 14 9 4 27 20 10 275 2 66 8 19 12 12 0 18 101 1 9 1 6 3 56 25 9 10 4 17 38 42 94 130 57 47 110 1 1 152 43 162 0 1 32 65 96 146 58 22 27 297 29 7 19 2 1 3 0 1 2 5 1 15 12 12 15 45 1 58 224 2 14 2 24 63 30 36 32 43 40 59 168 12 7 40 28 0 7 22 19 282 9 1 1 1 14 24 7 65 2 42 4 16 22 3 3 7 12 2 21 1 14 - 51 383 3 5 5 4 1 28 2 6 0 62 7 16 191 206 138 164 208 207 111 124 25 20 47 1 12 24 34 0 6 128 170 0 113 38 2 5 33 2 290 19 119 95 7 5 22 135 2 114 324 3 14 43 0 50 30 1 10 18 59 46 44 61 1 36 19 65 217 0 111 49 65 24 8 16 2 67 1 2 156 65 21 22 0 3 2 14 2 1 20 119 86 56 118 8 67 73 38 20 37 46 32 27 122 9 1 3 24 15 28 28 10 34 34 2 177 4 1 3 - 0 4 29 0 13 57 4 15 10 20 12 29 33 7 16 0 135 48 55 2 31 117 26 2 5 165 16 30 29 27 1 103 57 22 13 35 62 18 1 52 7 12 13 1 7 57 44 3 7 1 21 1 153 3 1 18 230 9 3 20 16 49 10 85 4 1 20 9 1 53 0 2 5 116 14 26 34 4 1 29 32 20 1 1 10 2 127 1 181 70 86 66 165 99 38 79 1 190 198 219 39 0 2 4 1 127 14 2 9 24 4 4 120 9 10 46 12 13 428 1 23 41 35 24 34 6 2 5 9 1 6 1 4 81 32 0 187 53 28 8 0 26 1 4 20 2 68 6 1 61 243 148 152 4 7 8 10 11 9 7 1 37 2 4 1 194 19 15 22 21 42 19 18 12 3 42 334 187 4 1 4 6 35 7 28 8 5 1 3 1 60 31 0 95 1 28 1 0 183 29 1 26 64 13 3 142 34 2 1 113 71 1 40 80 3 248 11 206 0 3 1 13 375 28 14 - 24 1 45 17 164 21 8 40 15 156 207 2 7 68 224 97 107 15 1 0 72 114 36 0 0 1 1 1 83 0 31 13 29 2 0 8 1 49 47 8 34 180 56 2 55 2 1 62 15 17 4 267 23 19 10 0 56 30 6 3 1 38 77 12 6 7 129 12 17 5 2 14 121 142 16 1 0 3 0 7 30 11 6 24 10 36 10 58 9 15 0 15 27 7 37 42 12 14 30 35 6 59 44 90 0 17 1 10 43 143 27 37 79 19 15 10 40 30 22 10 17 123 39 1 41 63 8 69 8 50 29 142 3 10 8 11 1 7 2 90 2 12 0 11 1 17 22 114 1 476 1 2 15 17 19 49 1 11 1 7 40 1 33 4 115 4 2 3 57 16 1 4 14 2 20 69 1 76 72 70 33 1 1 69 40 0 0 42 26 13 6 1 78 10 14 10 13 94 144 22 8 0 4 2 1 156 120 72 117 120 1 1 1 32 2 2 8 125 18 127 1 6 1 2 8 45 6 111 4 1 60 10 12 2 52 5 50 104 52 124 428 21 53 5 38 3 - 24 61 32 33 49 27 42 36 39 39 40 40 35 49 19 34 37 29 8 115 32 45 27 31 385 23 1 26 8 23 155 2 1 21 3 46 52 32 12 28 1 17 0 7 2 1 0 126 5 43 2 1 1 4 148 94 8 92 1 89 2 53 8 14 0 23 1 13 40 39 15 0 6 0 1 61 47 146 48 106 5 151 67 7 26 104 184 9 0 117 144 2 4 32 44 84 59 16 66 31 121 257 165 113 176 143 72 111 196 74 310 79 125 123 125 28 34 1 249 1 47 107 5 1 0 6 1 95 15 259 51 1 15 24 23 0 0 8 0 2 30 1 2 1 8 26 30 42 22 2 44 51 2 143 388 1 1 66 1 22 22 41 23 17 20 5 3 24 13 30 23 1 36 0 30 39 30 142 197 164 4 0 132 123 117 140 1 11 11 73 48 2 26 5 0 5 1 1 4 283 19 82 11 1 22 2 6 29 1 1 26 72 2 126 29 3 21 31 2 23 72 50 1 27 138 3 11 212 17 137 21 1 0 2 24 42 0 121 10 8 12 2 30 18 5 14 11 12 9 3 1 0 2 63 0 26 1 2 80 1 5 9 46 48 10 3 61 0 110 0 1 0 0 353 180 40 40 2 17 110 61 155 1 2 1 16 127 79 4 98 26 1 25 32 29 -2 14 1 1 104 172 19 1 44 27 299 22 32 10 81 24 12 1 1 0 32 18 10 8 9 95 1 2 1 1 38 6 29 4 23 26 37 22 121 1 2 0 6 2 30 26 70 18 40 0 5 16 32 12 78 373 37 4 1 31 172 176 0 40 5 42 298 0 1 22 55 0 95 1 2 1 2 31 6 32 7 0 22 80 66 116 34 12 39 26 14 1 1 40 67 1 12 0 1 2 67 50 44 0 111 0 6 1 6 79 1 141 104 119 0 21 3 12 4 62 70 119 240 4 7 26 26 6 28 44 30 151 95 3 65 1 121 49 12 12 22 66 40 12 5 1 132 122 12 2 2 96 41 1 6 0 14 3 2 8 28 40 40 12 1 57 75 3 1 9 0 1 236 1 1 2 37 5 1 3 30 134 1 107 111 18 5 62 67 1 75 0 1 14 2 6 89 3 2 17 3 103 104 14 1 54 2 4 0 9 0 31 0 91 -2 1 138 13 2 268 4 3 190 39 1 5 35 33 1 15 - 22 67 2 63 38 2 190 30 2 48 64 3 1 402 2 76 87 5 17 43 1 1 30 149 131 4 23 1 0 32 225 3 40 1 103 11 5 1 1 73 89 9 21 116 15 75 3 1 2 7 2 26 4 2 27 26 255 46 0 6 2 2 13 0 4 1 46 1 1 45 1 50 34 2 3';
