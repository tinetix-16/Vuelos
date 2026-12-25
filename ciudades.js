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
EAP|Aeropuerto de Basilea-Mulhouse-Friburgo|FR|6|EuroAirport Basel-Mulhouse-Freiburg BSL MLH ZBA ZDH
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
PTT|Pratt Municipal Airport|US|0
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
CNC|Coconut Island Airport|AU|20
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
TRI|Tri-Cities Regional TN/VA Airport|US|1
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
GIC|Boigu Airport|AU|45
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
WSG|Washington County Airport|US|1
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
CFO|Confresa Airport|BR|95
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
YNL|Aeropuerto de Points North|CA|184|Points North Landing Airport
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
UBB|Mabuiag Island Airport|AU|20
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
SRH|Sarh Airport|TD|230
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
BCO|Baco Airport|ET|16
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
SQI|Whiteside County Airport|US|0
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
FLD|Fond du Lac County Airport|US|0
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
MPR|Mc Pherson Airport|US|0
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
CCY|Charles City Municipal Airport|US|0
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
POH|Pocahontas Municipal Airport|US|0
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
RLD|Richland Airport|US|9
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
MTO|Coles County Memorial Airport|US|0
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
LDE|Tarbes-Lourdes-Pyrénées Airport|FR|6|Tarbes-Lourdes-Pyrenees Airport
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
CIR|Cairo Airport|US|0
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
GMZ|Aeropuerto de La Gomera|ES|139|La Gomera Airport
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
CSV|Crossville Memorial Airport|US|0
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
PAB|Bilaspur Airport|IN|29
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
YTW|Yutian Wanfang Airport|CN|24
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
TGC|Tanjung Manis Airport|MY|91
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
PEQ|Pecos Municipal Airport|US|0
PRX|Paris|US|0
PSN|Palestine|US|0
RSN|Ruston|US|0
SEP|Stephenville Clark Regional Airport|US|0
SPS|Wichita Falls|US|0|KIP
TPL|Temple|US|0
TXK|Texarkana|US|0
TYR|Tyler|US|0
VHN|Van Horn|US|0
WDG|Enid|US|0|END
MHQ|Mariehamn|AX|354
SPZ|Springdale|US|0
KAD|Kaduna|NG|80
RJB|Rajbiraj Airport|NP|64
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
TRT|Toraja Airport|ID|48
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
TMI|Tumling Tar Airport|NP|64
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
WWI|Woodie Woodie Airport|AU|35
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
STK|Sterling Municipal Airport|US|3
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
VDY|Aeropuerto Jindal Vijaynagar|IN|29|Vidyanagar Airport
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
LUR|Cape Lisburne LRRS Airport|US|84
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
IXT|Pasighat Airport|IN|29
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
SVI|Eduardo Falla Solano Airport|CO|37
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
TMJ|Termez Airport|UZ|306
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
SDT|Saidu Sharif Airport|PK|109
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
SUP|Trunojoyo Airport|ID|23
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
DUE|Dundo Airport|AO|150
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
PCQ|Boun Neua Airport|LA|149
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
UUA|Bugulma Airport|RU|14
TTT|Taitung|TW|69
BWK|Otok Brač|HR|163|Otok Brac
RRS|Røros|NO|74|Roros
IAA|Igarka|RU|166
PPE|Puerto Peñasco|MX|207|Puerto Penasco
HBQ|Haibei Tibetan Autonomous Prefecture|CN|24
SXI|Sirri Island Airport|IR|22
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
NGL|Ngala Airport|ZA|27
PTN|Patterson|US|0
RHP|Manthali|NP|64
STD|Santo Domingo|VE|94
XZJ|Generic Railway Station|JP|10
ZYK|Shekou|CN|24`;
/* Aeropuertos de las ciudades que tienen varios o cuyo código no es el del aeropuerto */
window.AEROPUERTOS={"SRI":"AAP","ACV":"ACV,EKA","IZM":"ADB","DFW":"DFW,DAL,FTW,ADS","BUE":"AEP,EZE","AEX":"AEX,ESF","FTW":"DFW,FTW,AFW","MUC":"MUC,AGB","PIT":"PIT,AGC","AGS":"AGS,DNL","CAK":"CAK,AKC","AMA":"AMA,TDW","DRO":"DRO,AMK","MRE":"MRE,HKR,KEU,ANA","ESK":"AOE","DEN":"DEN,APA,BJC","STO":"ARN,BMA,NYO","ATL":"ATL,FTY,PDK","AUW":"CWA,AUW","AVP":"AVP,WBW","MEL":"MEL,AVV,MEB","TUS":"TUS,AVW","LTS":"AXS","PHX":"PHX,SCF,AZA,DVT,MSC","MSC":"AZA,MSC","AZO":"AZO,BTL","SFY":"BDL,CEF,BAF","BPO":"BAR","PHL":"PHL,TTN,BBX,PNE","HFD":"BDL,HFD","ICT":"ICT,BEC","SEA":"SEA,PAE,BFI","MOB":"MOB,BFM","BFS":"BFS,BHD","MIL":"MXP,LIN,BGY,PMF","ELP":"ELP,BIF","BKG":"PLK,BKG","BKK":"DMK,BKK","CLE":"CLE,BKL,CGF","LAS":"LAS,VGT,HSH,BLD","BPT":"BPT,BMT","BOS":"BOS,PSM","SSI":"SSI,BQK","BRU":"BRU,CRL","EAP":"BSL,MLH","PAR":"CDG,ORY,BVA,LBG","WAS":"IAD,DCA,BWI,MTN","BWI":"BWI,MTN","BZE":"BZE,TZA","SAO":"GRU,VCP,CGH","JKT":"CGK,HLP","ROM":"FCO,CIA","SSM":"CIU","SAN":"SAN,MYF,CLD,SDM,SEE","TPA":"TPA,PIE,TPF,CLW,SPG","CMB":"CMB,RML","CMH":"CMH,OSU,LCK","BHZ":"CNF","CPH":"CPH,RKE","STL":"STL,SUS,CPS","MYR":"MYR,CRE","JAX":"JAX,CRG,NIP,VQQ","SPK":"CTS,OKD","CTU":"CTU,TFU","CVG":"CVG,LUK","NHA":"CXR","DAY":"DAY,MGY","DTT":"DTW,YIP,DET","DLH":"DLH,SUW","MOW":"SVO,VKO,DME,ZIA","CHI":"ORD,MDW,PWK,RFD,DPA","VPS":"VPS,DSI","DKR":"DSS","DUS":"DUS,NRN","DXB":"DXB,DWC","HOU":"IAH,HOU,IWS,EFD,DWH","TOV":"EIS","NQT":"EMA","MDE":"EOH,MDE","WDH":"WDH,ERS","ANK":"ESB","ZOO":"ESS","ETH":"ETM","NYC":"JFK,EWR,LGA,SWF","ZME":"EWR","FAT":"FAT,FCH","MSP":"MSP,STP,FCM,MIC","GCN":"FLG,GCN,VLE","FLL":"FLL,FXE","MIA":"MIA,FLL,OPF,FXE,TMB","NFL":"FLX","FMY":"RSW,FMY","TOP":"TOP,FOE","FRA":"FRA,HHN","FYV":"XNA,FYV,SPZ","GSP":"GSP,GMU,SPA,GDC","NOU":"GEA,NOU","GEG":"GEG,SFF","GEO":"GEO,OGL","RIO":"GIG,SDU","SEL":"ICN,GMP","LYS":"LYS,GNB","GNO":"GNB","SFQ":"GNY","ILE":"GRK,ILE","RTW":"GSV,RTW","UBS":"UBS,GTR","BAK":"GYD","YVA":"HAH","HAM":"HAM,LBC,XFW","HAR":"MDT,HAR","ALY":"HBE","LUL":"PIB,HBG","PDX":"PDX,HIO,TTD","JAN":"JAN,HKS","JNB":"JNB,HLA","TYO":"HND,NRT","JCN":"ICN","IEV":"KBP,IEV","THR":"THR,IKA","ORL":"MCO,SFB,ORL,ISM","ISN":"XWA,ISN","IST":"IST,SAW","OSA":"ITM,KIX,UKB","JDF":"IZA","SDQ":"SDQ,JBQ","JOG":"YIA,JOG","KCL":"KCQ,KCL,KCG","REK":"RKV,KEF","MES":"KNO","KUL":"KUL,SZB","LAX":"LAX,ONT,VNY","LON":"LHR,LGW,LTN,LCY,STN,SEN","SSR":"LNE,SSR","SDF":"SDF,LOU","SDZ":"LSI","MAF":"MAF,MDD","MKC":"MCI,MKC,OJC","MEX":"MEX,TLC","WCA":"MHC","SAC":"SMF,SAC,SCK,MHR","OMA":"OMA,MIQ","TIP":"MJI","DNM":"MJK","MMA":"MMX","MMY":"MMY,SHI","MOH":"MOH,MWS","NLP":"MQP","MSY":"MSY,NEW","NBO":"WIL,NBO","GAO":"NBW","NGO":"NGO,NKM","YAO":"NSI","SBY":"SBY,OCE","OCE":"SBY,OCE","OKC":"OKC,PWA","OSL":"OSL,TRF","BUH":"OTP","PTY":"PTY,PAC","BJS":"PEK,PKX","LFI":"PHF","ZWB":"PHF","PIP":"PIP,UGB","PSP":"PSP,UDD","SHA":"PVG,SHA","SFX":"PZO","ZRK":"RFD","SJC":"SJC,RHV","MJV":"RMU","MLW":"ROB","TUL":"TUL,RVS","SAT":"SAT,SSF","TJX":"SDM","MTS":"SHO","SJU":"SJU,SIG","SIN":"SIN,XSP","SLU":"UVF,SLU","STT":"STT,SPB","TCI":"TFS,TFN","TPE":"TPE,TSA","VCE":"VCE,TSF","ULY":"ULV","SRZ":"VVI","WHU":"WHA","ZYI":"WMT,ZYI","TWB":"WTB","YEA":"YEG","YTO":"YYZ,YTZ,YHM,YKF,YKZ","YMQ":"YUL,YMX","YVR":"YVR,YXX","RMO":"RMO,KIV"};
/* Latitud y longitud, en grados enteros y en el mismo orden que CIUDADES. Sirven para calcular cuánto dura la escala */
window.COORD='42,-88 33,-97 34,-84 52,0 33,-97 40,-105 41,-74 50,9 41,29 39,-77 49,2 45,-93 52,5 42,-83 48,-122 30,-95 34,-118 39,-90 35,-81 38,-122 36,140 42,-71 41,-74 41,-74 -34,151 -24,-47 33,-112 36,-115 56,38 25,55 9,39 48,16 25,52 44,-79 -27,153 41,2 36,51 48,12 -6,107 23,113 14,101 51,4 -26,28 40,-4 29,-81 15,121 40,116 29,77 -18,-150 9,-80 47,9 31,121 -37,175 26,-80 41,-112 -1,37 -32,116 49,-123 5,-74 -38,145 19,-99 61,-162 42,13 46,-74 3,102 54,13 25,103 51,-114 61,-150 1,104 40,-75 23,114 53,-2 51,7 45,9 19,73 -9,147 59,18 -33,-71 -5,119 60,30 53,13 34,109 -12,-77 60,25 65,-148 51,-1 26,-80 -35,-58 30,31 42,-123 38,24 39,-9 46,6 55,83 22,114 52,21 21,-87 -9,160 22,39 46,-123 37,127 46,-111 13,78 31,104 24,54 38,127 -16,-48 -20,-44 41,-74 11,107 58,-152 24,58 33,-117 39,-77 28,85 -41,175 -8,-35 -44,173 35,136 -23,-43 17,78 56,13 -18,168 62,130 25,122 -7,113 21,-158 25,47 34,130 58,-134 -35,139 33,-117 36,-87 60,11 -17,146 62,-114 53,-6 21,-103 28,-83 1,173 30,107 49,9 -18,177 41,-74 23,88 40,-80 -9,115 44,11 13,80 34,-8 50,14 32,119 36,-79 31,114 52,-2 6,3 48,8 34,-118 47,7 52,7 56,-3 37,3 18,-66 7,80 67,-163 30,120 54,10 48,8 10,124 51,-3 -7,39 44,26 21,106 -16,-152 35,137 42,123 39,-121 46,5 40,3 6,-76 32,35 23,73 54,-114 43,5 65,-165 37,-122 55,-132 59,-158 25,-77 50,30 37,31 4,114 47,19 -34,18 26,128 -30,-51 -16,167 40,33 40,33 43,141 70,19 39,122 51,7 21,-156 50,-97 44,7 10,-67 37,-4 45,12 35,114 -16,-56 56,-133 40,-83 25,55 30,-98 27,-80 64,-69 42,-71 56,-4 28,113 50,6 29,48 -12,131 -18,178 67,-51 -1,175 -3,-60 26,-100 60,5 38,-122 48,13 67,14 9,7 24,90 52,-2 -17,-151 36,120 -19,147 57,61 32,36 4,99 41,-72 48,14 32,131 59,-157 39,117 41,-73 46,127 64,-22 0,32 57,24 60,18 48,16 45,-76 25,67 30,-82 43,77 27,-82 36,104 43,132 41,-82 40,-86 -26,33 51,5 27,107 55,-2 54,-1 -11,142 -22,166 30,-90 -13,-39 6,116 38,113 63,10 37,10 51,4 -18,-63 41,112 23,108 17,-88 -19,48 44,1 47,9 24,118 38,0 38,-86 -8,110 41,-70 34,35 37,102 44,88 -10,124 26,51 48,-118 4,74 52,4 43,-88 -1,-49 35,129 0,-79 37,117 32,120 39,-95 49,11 5,-4 73,-56 39,0 36,129 63,-92 -4,128 -1,117 8,98 33,-80 26,50 -7,147 44,40 52,104 20,110 10,-84 34,-118 -25,-49 41,14 45,-64 -3,141 55,-6 -16,-68 -6,39 54,-167 44,-70 35,69 6,0 46,-109 64,-52 65,-157 42,-73 2,110 45,11 71,-52 15,-90 -2,30 47,-2 41,-96 -17,-66 34,73 -35,149 29,116 -17,-151 36,60 42,-73 39,-84 22,114 52,10 30,122 47,11 3,-77 32,117 10,-61 45,-1 54,-2 28,121 30,53 55,-163 28,-15 18,-63 47,7 37,-6 55,-133 40,-120 43,-74 -4,-39 45,20 14,-89 58,12 -4,40 47,143 19,99 38,27 37,-120 -4,152 44,-116 44,125 71,-53 17,96 38,-77 32,-81 18,-65 38,106 36,-84 18,-70 66,-38 28,-16 32,-111 34,-117 29,-98 42,-1 18,103 37,-76 19,-68 -9,13 53,-60 34,-120 45,34 57,66 51,71 26,120 -2,-80 69,-51 37,-122 25,-82 25,119 54,19 61,17 18,110 35,-107 71,-157 41,-71 60,-152 54,28 37,15 34,-118 52,-1 38,-5 -8,157 27,76 -20,169 43,-89 38,-26 23,-82 51,-2 50,-92 34,127 -1,131 62,-160 45,39 26,92 50,20 35,-121 48,18 -5,55 15,121 22,114 42,-73 -4,15 66,-37 41,-9 21,-157 45,8 47,29 37,121 42,-71 43,23 41,-73 51,14 51,12 38,114 -6,144 35,-90 1,104 0,35 44,-73 23,-110 38,13 35,-98 23,117 11,-61 55,25 10,76 -15,28 1,104 51,3 43,-3 43,-76 1,125 46,16 41,17 42,1 31,77 -20,58 68,-134 -25,31 33,52 56,93 1,127 16,33 19,74 24,40 -31,-64 35,34 49,17 6,1 61,73 40,-84 57,-2 48,-89 -16,167 39,1 49,8 42,86 30,91 28,84 27,81 59,-152 18,-63 13,-8 18,-88 43,-111 0,109 32,74 22,-72 23,76 52,-1 41,23 55,56 58,-68 15,-17 15,-17 50,-119 41,-4 44,11 36,129 62,17 5,100 32,120 43,-79 39,-74 40,-77 27,-83 -20,-40 43,-86 -7,110 21,-105 49,8 44,-121 41,69 33,130 21,79 56,9 15,74 -3,115 39,-27 22,96 44,-123 -15,-148 -3,105 18,-78 71,24 42,-76 54,-3 2,112 41,-73 38,-123 41,-75 35,-82 39,-107 38,-122 -17,-49 53,50 -28,-49 -21,139 67,-145 47,15 60,15 52,5 64,-161 -21,56 51,-1 -4,56 42,-94 -18,-141 42,-71 27,56 -3,33 -43,147 32,121 35,-87 59,25 33,44 2,45 38,-99 -32,149 52,-107 48,-123 27,100 62,-163 13,145 41,110 12,109 34,-87 -28,153 -10,-36 52,6 70,-148 54,-3 42,-86 42,-5 47,-114 35,127 34,-118 48,-53 46,-119 4,10 19,-81 -19,147 40,-2 38,-78 21,82 34,-118 30,57 30,-84 37,-8 16,-88 29,105 50,-66 41,-72 26,85 26,-82 30,-86 15,-24 70,30 35,111 32,-106 47,24 -3,37 48,-122 10,-76 44,9 32,119 21,110 48,135 58,-154 58,-153 57,-153 51,-3 9,107 47,40 37,-93 55,73 65,-127 58,-153 28,129 37,-80 47,-71 43,-78 63,-165 -6,-35 61,-45 -2,35 42,45 36,-83 30,-87 17,-88 59,6 34,-79 53,-3 30,-86 7,100 63,-165 -39,177 -38,176 13,-70 53,-1 32,-8 60,-155 35,-119 56,49 32,-102 16,108 36,-94 41,-85 7,126 70,-22 63,-165 41,-74 -15,-65 29,120 -21,149 39,-109 23,120 38,-84 77,-69 44,43 41,80 61,69 57,-135 30,-92 42,141 20,86 63,-164 18,-65 62,-166 44,-88 36,-96 40,4 -41,173 42,-70 36,-80 35,118 41,141 56,-158 37,-114 35,133 -16,179 34,-81 3,113 12,37 -2,29 10,100 -45,169 43,-71 14,-87 -4,36 59,-157 25,110 60,-77 -19,-48 -41,147 12,-2 42,21 60,16 51,6 -4,144 34,-118 42,-91 29,-14 -5,150 20,-156 16,-62 61,-46 -18,31 62,-166 49,-57 26,-80 -10,142 26,-80 -2,106 31,30 41,-78 39,-2 -3,-44 21,-102 -35,-56 4,114 41,20 62,-164 30,-82 -7,-35 -33,152 61,-162 43,-112 52,17 12,76 36,15 36,-1 36,28 52,8 4,12 50,-5 5,115 25,-107 27,54 8,77 11,76 40,45 -4,137 37,35 37,-108 35,25 38,58 38,46 29,-111 46,7 -1,120 32,75 41,-76 50,-4 -16,129 -8,157 40,50 36,44 60,-162 34,133 61,-151 39,-4 25,105 29,110 34,75 19,-72 -18,122 45,137 44,-97 51,17 34,132 55,21 41,18 23,120 45,37 40,-76 -30,31 42,-88 46,-92 28,107 -12,43 -12,43 13,-82 60,16 40,110 53,-1 73,-85 61,17 10,42 39,-120 27,-82 -40,176 31,49 34,-112 -23,17 38,-97 44,10 61,-162 0,9 27,34 40,-89 -8,120 61,-163 25,83 32,-90 -46,171 50,19 52,-3 77,-69 42,70 17,-62 32,-81 38,141 -10,-139 59,16 30,-91 -26,-55 46,31 38,-75 38,-76 -9,-140 44,-76 36,-112 37,28 51,6 22,-160 -41,-73 -8,111 43,9 32,131 41,40 52,0 44,16 -34,26 53,-106 17,-88 -33,-61 -39,-62 5,32 21,107 34,134 -1,134 50,-5 -33,-69 62,-161 54,-123 44,-103 -22,-69 -1,100 -23,117 -21,167 62,51 19,106 3,173 -46,-67 -10,142 1,101 48,-114 41,-90 48,10 13,-60 -18,-150 31,111 33,-112 31,105 -13,29 55,-105 39,-105 33,120 -14,34 -13,45 60,-70 55,61 73,-78 47,14 44,51 -10,150 58,8 18,-65 47,14 37,-6 62,-166 42,9 62,-76 47,-101 -39,174 49,-3 42,-92 33,131 62,-72 18,83 -17,139 19,-71 -7,108 -16,-39 -11,-37 67,-146 -24,-70 -9,116 65,-166 60,151 60,-162 49,8 59,-106 32,112 65,-152 50,24 75,-95 14,79 39,-29 51,11 40,-75 41,-73 43,-71 35,-85 62,-78 -10,162 59,-152 71,-24 1,35 7,-73 41,-71 39,141 11,77 58,-158 -1,35 -2,35 49,-2 -20,149 -28,146 -5,146 -1,35 61,-70 59,-157 -20,-55 23,85 64,-162 -1,35 -34,22 -21,-48 65,-161 62,17 41,-72 64,-161 33,-94 63,-162 62,-162 -17,-180 64,-172 36,129 -10,143 37,29 62,-163 53,9 12,105 28,102 60,17 50,18 64,-170 27,43 53,-67 12,15 70,23 22,101 -14,168 -10,143 33,-17 47,-97 51,-94 -27,153 70,-151 -25,26 48,9 55,-162 18,-77 -5,-43 59,-152 65,-123 17,103 46,15 28,106 48,-2 -35,136 47,-111 44,4 43,18 -38,175 68,-135 32,54 23,77 28,-14 26,100 46,-89 -5,40 42,-94 -20,-70 70,-94 -8,140 70,30 45,-86 24,91 -17,179 -16,168 -27,-49 34,117 38,-88 25,97 -37,-73 29,-106 40,140 -1,136 45,-69 9,43 34,-78 27,83 41,-124 43,75 39,-77 -20,35 -25,-58 40,0 69,-90 26,115 -3,26 -23,151 13,39 35,-102 6,-77 11,79 21,109 14,2 31,108 61,77 27,88 34,-102 23,114 52,-2 33,13 50,10 44,18 52,7 5,115 43,-81 18,-88 65,-155 6,118 20,-101 -15,-148 30,-10 17,54 65,-166 -26,139 -7,157 61,-78 -13,-176 -18,139 46,85 56,-61 -6,141 57,-159 -5,39 42,-70 61,-165 28,-81 21,-90 38,110 -25,32 -16,-152 41,9 -42,174 43,-71 -4,-56 8,99 12,122 0,117 38,-82 12,108 -23,-51 67,-157 40,79 48,8 46,-81 39,76 24,120 55,-60 56,-132 22,-102 60,-163 5,-76 38,122 39,16 41,-122 66,-66 66,22 11,123 21,-157 6,2 58,16 15,-61 43,-106 25,82 30,122 18,43 5,115 54,-166 30,78 -2,34 24,124 33,113 12,43 67,-54 48,-78 -3,136 51,10 43,-84 26,-98 47,-84 47,52 24,118 47,7 46,9 11,-85 51,-3 52,6 35,119 17,82 67,-158 67,-157 25,-77 -25,143 33,111 17,81 61,15 49,-124 68,-152 65,-163 71,-160 70,-157 11,125 34,119 51,-120 61,-165 59,-157 16,-87 25,125 29,105 42,-80 11,-64 42,-77 53,-2 42,-83 -17,-144 35,33 10,126 31,-88 63,-160 25,94 -18,141 52,55 42,-74 26,120 69,-105 -16,35 38,-122 -22,-65 3,28 60,-163 -23,168 55,-59 37,-79 -19,-65 -41,-71 36,-82 25,99 3,173 44,-72 12,-86 68,-165 -15,39 24,121 55,-60 13,75 69,-53 12,120 49,-122 69,-96 31,-85 55,-3 42,-73 2,30 24,33 10,-14 38,-80 36,25 53,158 48,0 44,-69 60,-140 -24,139 44,-114 -8,-79 6,102 40,-74 37,37 69,15 66,-161 66,-163 67,-160 67,-161 65,-162 49,-123 37,80 61,-161 27,95 2,117 -16,168 15,75 7,158 -21,-49 -3,37 33,132 -10,144 53,84 40,-76 44,-74 38,-119 -12,160 21,73 63,-160 38,77 36,-106 -9,122 47,-92 4,115 39,-77 41,-97 65,-163 66,-129 -34,142 58,56 66,-168 58,-78 61,-165 35,112 46,-65 -15,168 -35,118 49,45 55,15 22,92 40,-90 -18,128 41,-74 39,-75 43,28 32,20 -9,142 33,-92 19,-96 6,100 50,128 59,-70 35,-92 32,-106 70,-144 44,-76 18,-16 16,103 -5,105 16,75 41,14 62,-157 39,-77 40,-80 -2,-55 66,-18 27,-80 37,50 47,28 10,104 41,16 32,44 -24,134 46,-85 65,-158 68,15 6,7 46,-94 10,106 52,6 60,-112 52,46 -14,-178 28,84 21,-100 -28,152 63,114 -3,153 -11,-52 61,7 20,-80 18,-65 18,-65 51,-2 68,-167 67,-160 68,-163 4,118 5,118 -38,141 22,73 37,27 37,-86 -12,27 0,174 -41,146 57,-77 49,120 -25,114 66,-156 44,-71 35,128 -1,35 -30,153 13,37 65,-126 -9,161 10,78 61,-161 -28,149 42,3 43,46 49,6 -23,144 -26,146 14,109 22,84 39,-78 66,14 41,-73 -10,144 75,-57 74,-57 5,7 -4,15 -2,34 44,-92 -25,31 53,15 48,17 49,-123 16,108 50,36 29,112 -30,-71 -1,123 -33,149 30,-89 28,34 52,39 63,-160 41,-72 57,-133 60,22 40,20 57,-4 41,-3 -46,168 -6,145 42,-124 35,117 -30,30 47,-1 71,30 -3,40 36,136 26,87 68,-64 39,9 43,-74 -9,148 51,-4 61,-146 34,47 53,-1 -38,176 45,-88 -14,-72 12,-67 33,-115 38,140 -35,147 61,-116 54,12 -12,134 -39,-68 39,106 56,13 42,-72 31,48 -10,-68 -36,147 23,-106 -6,133 46,21 59,-160 43,144 29,-13 40,-79 66,-166 40,113 -3,151 52,7 -8,-75 8,-82 -27,144 -4,123 44,-68 1,25 56,-133 55,-132 8,125 1,98 51,-57 56,44 71,28 49,-122 69,33 -19,-160 35,138 49,7 45,-91 62,-157 48,-104 17,-97 43,48 25,98 -2,-56 -38,-58 -31,151 -10,-48 52,-4 10,119 -14,168 68,14 42,119 37,25 41,-82 -9,-64 -16,-142 44,-73 1,-77 42,-71 36,-121 31,-92 50,-6 14,-61 11,-74 28,87 63,8 -21,-160 43,0 -39,178 61,-161 61,-162 59,-162 31,-96 32,48 56,-159 13,108 -12,137 71,26 66,77 34,72 35,-3 12,122 48,-101 59,-157 60,-157 59,-159 12,77 -32,141 20,106 59,-160 -13,41 38,-82 -3,108 -27,149 53,1 -5,123 29,121 17,-23 57,-154 24,109 60,-164 60,-164 69,17 57,-62 42,-76 -21,168 -21,167 42,-5 34,129 41,-72 44,-91 23,6 -16,168 32,114 38,-122 -34,115 51,-2 -20,119 41,-98 44,10 -18,126 37,-76 37,-76 37,-77 34,134 16,-87 -15,145 41,-73 57,10 -16,34 65,41 62,-160 62,-160 37,-111 52,108 59,-107 -52,-69 38,13 -10,161 12,-69 29,119 70,31 56,-134 38,-81 66,-146 33,129 20,-80 -18,26 59,-70 35,-77 35,134 52,114 -43,-65 27,114 43,-6 -5,12 4,-75 7,122 64,-96 61,-94 54,-58 52,10 46,11 42,-86 -21,143 30,130 31,106 72,-56 0,174 0,173 -25,152 42,-96 -2,41 -34,122 3,112 46,-85 40,-88 -4,-63 63,-117 38,43 -12,44 38,40 -53,-71 28,129 42,-84 1,121 47,124 -16,-146 9,123 7,-2 59,-159 38,-108 46,-67 43,94 36,45 18,-66 58,-136 51,37 -34,146 -27,-53 36,-77 24,-76 38,-123 33,-82 15,105 -15,-147 11,-72 5,115 36,7 45,12 20,43 4,-74 7,152 59,-135 41,-73 -35,147 -14,137 27,113 -14,-52 42,-73 -41,146 47,-112 21,-71 40,-107 46,-117 -40,144 36,-76 22,-101 43,-9 62,-157 -37,150 24,-110 -3,112 20,100 52,-8 -23,140 60,-45 39,-97 36,112 -31,153 -15,-39 70,-69 47,1 59,-135 -32,29 41,-72 73,-56 73,-56 9,168 -28,144 49,4 43,21 35,120 11,-75 2,173 65,-149 25,-81 -36,150 9,99 -6,-47 7,-58 48,-4 42,-74 37,-122 -1,-56 40,-107 49,-116 37,109 62,5 53,40 41,73 16,-89 10,44 33,75 -11,166 23,101 38,-117 51,-59 39,-75 39,-120 30,118 40,-75 67,-153 9,126 -23,-149 -19,169 33,-85 44,-74 28,83 41,-77 3,-75 -5,155 40,-112 -9,143 26,78 -33,28 -2,114 51,143 57,-170 39,-92 37,-120 37,-2 36,32 -1,30 59,-162 61,-161 61,-162 60,-163 42,-74 -21,142 58,-154 69,-82 -11,-59 -10,143 65,12 55,-2 5,-72 40,-80 38,-87 44,-73 37,-4 64,-77 62,-111 28,37 24,38 69,16 28,114 -20,149 -39,-73 58,-104 36,-6 38,139 58,-153 67,154 40,95 -25,153 -21,117 -28,21 41,-80 35,-112 -9,158 -27,31 35,-112 32,-85 35,106 34,11 37,12 78,-71 55,-78 45,-90 -10,142 45,38 41,141 65,-14 -22,-151 -22,35 17,43 -3,29 48,-104 12,-62 34,131 -4,139 -10,143 -17,-44 -40,148 23,113 76,-65 38,-89 41,9 47,0 27,53 -11,160 67,-126 46,-118 69,-81 39,35 -23,-52 60,-165 21,40 33,-105 -25,-65 63,-143 -16,-141 28,100 -14,-146 35,-120 26,33 71,29 56,85 61,-46 23,80 51,-56 29,-18 50,-105 43,-124 7,171 64,-139 59,-66 28,42 8,48 -6,144 63,-156 43,-79 36,-118 0,37 1,38 34,-80 35,-97 51,-1 7,81 29,-81 -55,-68 66,13 35,126 24,56 27,105 1,173 2,173 -1,174 32,-86 20,41 33,-91 -5,141 -9,122 46,-89 8,-73 30,71 27,-77 52,-94 45,82 37,-95 65,-158 40,-78 43,-2 27,97 27,89 -3,113 20,93 14,98 24,99 37,53 35,-97 43,-75 40,53 43,130 -9,-41 24,87 45,4 -18,16 51,-127 31,108 43,-124 35,133 -5,-49 53,-93 28,130 42,-89 38,-122 -18,26 42,-75 37,54 59,38 10,-73 39,-85 65,19 26,86 -8,119 -26,-49 40,41 48,7 -29,27 44,82 43,-86 9,18 28,-100 54,91 65,57 44,-70 27,129 43,-74 47,-99 63,7 20,74 45,-123 66,-154 63,18 43,-88 58,-135 40,-89 48,10 42,-71 -27,-59 -9,143 -13,-69 4,9 41,15 -29,115 38,-28 12,9 64,67 54,-4 38,16 61,15 35,-83 57,-154 42,-71 29,113 3,118 35,-93 -2,110 -30,148 -23,120 58,-6 40,25 36,36 6,-11 -15,-41 -11,153 39,-78 6,95 1,-77 41,-74 3,36 9,-82 38,21 34,-118 -15,30 62,6 59,-3 33,-118 -9,151 67,67 48,88 38,48 45,-73 38,-79 56,-121 9,13 -18,-70 25,-76 44,86 39,-31 50,57 -20,23 66,13 62,-158 50,-61 47,-87 66,19 27,-110 39,-90 68,25 -1,31 30,109 13,101 6,81 67,-144 39,-76 -23,119 -21,144 56,47 30,67 29,61 48,-81 -13,48 39,-87 55,86 69,87 35,136 40,98 48,10 44,122 36,-80 47,-117 32,106 -20,63 62,6 45,-66 39,-80 43,-114 43,27 8,-13 21,92 35,-79 5,163 17,-93 66,-144 66,-150 66,-147 47,125 19,-98 42,-71 -16,168 21,100 43,-71 38,-109 -27,-65 50,-125 -18,-143 46,48 53,-56 -24,29 20,102 -29,32 60,14 35,-120 34,-83 -15,168 43,-72 11,123 45,19 -50,-72 -14,168 35,32 43,-85 -7,-36 -2,-56 59,-155 60,-154 64,11 33,116 -31,121 1,123 -18,140 27,88 27,86 28,82 27,85 38,-108 36,27 37,114 5,7 46,12 -28,118 4,115 50,80 -9,119 45,-70 37,-90 27,75 39,-107 41,-79 41,-79 34,-114 -3,141 63,-156 -10,120 6,37 -15,142 -29,25 37,-84 24,116 56,38 54,-64 0,30 -18,25 69,28 34,135 36,24 68,-146 42,19 36,-119 7,38 63,15 -25,32 44,-70 55,-163 12,93 -23,119 38,140 -35,174 27,104 5,-76 -11,-69 47,-120 67,-152 -3,116 37,-6 -13,142 42,43 -14,-146 66,73 44,-94 20,-155 57,-170 13,-17 41,-75 11,40 -33,138 41,-73 43,-71 29,117 -1,9 42,42 29,51 33,-84 65,11 47,-89 50,-94 66,25 -23,119 54,87 13,124 70,-163 39,-82 49,-120 42,-84 -32,159 45,-111 50,22 -17,-145 51,0 40,-79 68,-115 21,-17 63,75 47,-120 50,-125 26,94 -25,-53 45,-75 40,-87 40,-85 37,-118 34,-118 -19,-136 34,-5 17,-90 31,41 31,117 -5,140 -18,-70 35,-117 34,-117 -23,119 26,-97 28,-80 58,-103 5,-76 33,130 35,-117 40,-81 -16,-144 42,-92 20,75 10,124 35,-112 52,0 36,13 8,-77 49,-93 30,48 42,-90 35,-118 38,-122 64,-159 -19,170 -20,170 34,-118 -13,-74 -36,174 37,67 40,-78 57,-154 57,-154 36,74 48,-99 46,14 32,-65 61,-135 20,74 -22,-51 23,104 34,132 -16,-140 30,-93 47,138 39,-28 70,25 24,100 -8,160 31,73 56,-133 76,-83 -11,142 61,24 -16,168 44,144 54,-3 -19,-139 21,101 37,118 38,-101 37,-89 9,81 -8,114 58,-154 58,-154 58,-153 67,-86 -31,152 68,-140 40,118 26,73 43,-84 40,67 23,-103 44,-106 45,-107 41,-81 42,-4 63,-154 3,73 48,87 42,-78 14,108 33,-88 -8,159 39,-110 60,-1 -24,151 43,-83 -8,113 38,-113 -29,26 42,-94 43,-93 38,26 58,-152 42,-79 42,-86 43,-88 41,-90 43,-86 41,-88 42,-88 43,-89 42,-87 40,-91 43,-88 42,-90 41,-87 41,-89 42,83 -7,158 31,131 29,-82 -4,40 -27,-70 64,65 -12,-56 29,50 56,102 -14,132 -28,-52 39,42 39,-28 10,35 41,-6 42,19 25,61 41,-112 47,-122 17,-100 38,-121 55,-129 9,-76 -8,125 28,46 57,-134 26,-103 -23,15 64,-114 62,-121 64,-117 42,-85 38,27 44,-86 7,14 39,-77 8,35 18,-67 56,52 62,6 51,3 21,-157 26,-109 -12,136 -20,134 64,23 -4,-73 18,-67 52,-2 43,3 23,120 61,6 8,37 39,-76 70,22 -3,-65 40,-76 2,-79 18,-63 -9,121 46,24 34,62 25,93 43,143 32,15 20,122 38,45 38,-86 38,-85 39,-88 39,-86 37,-85 20,-71 46,-113 -8,161 34,-117 -7,-65 24,93 36,11 38,-87 41,36 40,18 46,-119 -46,-72 37,25 37,127 25,74 -23,44 18,99 45,-75 15,109 58,-157 48,35 -11,-65 -10,-59 31,-98 60,-109 43,-71 -5,-81 25,92 -13,143 37,119 -3,-79 43,-94 66,-23 43,-112 -13,32 44,-88 52,4 47,10 41,-84 41,-84 39,-84 40,-84 40,-85 26,56 52,6 31,37 33,-117 28,-83 47,27 -33,-66 50,-125 45,4 64,-146 64,-145 63,-70 47,-105 48,-107 49,-110 48,-106 53,45 16,104 33,-93 22,71 53,-91 27,-82 36,106 17,-88 5,8 52,-2 56,11 38,-85 52,143 34,46 71,-52 -6,140 10,-85 17,47 63,28 19,-104 8,-63 8,-63 9,-72 40,-88 46,-94 65,143 70,21 -5,141 -17,168 56,9 -4,-80 -37,144 37,51 29,56 8,100 28,-82 10,80 51,51 36,-93 28,0 37,39 41,-106 5,103 42,-92 26,80 17,99 13,-81 46,26 68,53 36,-121 45,-90 45,-87 39,21 34,-89 34,-84 39,-121 39,-121 39,-119 37,-121 37,-120 39,-119 37,-120 37,-122 45,14 49,-55 54,-78 34,-119 33,-103 35,128 51,7 58,-135 41,-116 -1,102 49,-118 48,123 38,-98 44,-119 16,-23 -20,149 46,-124 38,111 43,-72 42,-109 18,94 -2,104 59,5 -22,-42 46,-79 -6,144 -22,-41 43,-108 -1,176 -2,176 -3,176 62,-159 37,-101 -24,-148 -32,-69 29,-14 38,-1 32,75 48,26 21,-157 43,-123 19,110 19,111 6,80 34,-119 35,-117 34,-117 35,-118 35,-118 34,-118 35,-118 34,-90 41,-83 -3,177 -1,176 -1,175 61,64 37,-79 41,-77 41,115 39,-98 32,107 42,-86 -32,-61 45,42 46,122 65,17 -23,-153 35,-2 56,13 35,-115 39,88 -14,-145 66,60 44,145 -16,46 41,38 38,-80 -12,-75 53,-9 -26,-55 41,-112 35,136 -26,-58 66,15 39,140 21,-87 38,-100 63,-91 62,-93 50,-113 32,-95 16,-61 23,100 46,-63 2,99 39,39 45,-97 38,21 16,49 53,59 66,-145 65,-141 65,-151 66,-149 32,76 39,27 -3,29 46,-88 46,-84 46,-60 46,-87 8,124 54,0 48,-123 44,-123 4,103 -23,-135 -28,32 37,137 33,-115 50,-93 67,21 41,-117 20,-72 44,-100 37,-122 28,54 42,-94 43,-94 41,-91 43,-93 42,-95 41,-94 43,-91 42,-91 40,-91 43,-93 42,-95 40,-90 40,-93 42,-93 41,-91 44,-92 41,-92 43,-95 40,-95 40,-91 -39,176 28,-97 50,-111 6,100 57,53 41,-99 -1,32 39,-77 41,-76 41,-78 17,44 -6,-79 18,-93 -12,49 11,49 -19,33 44,-6 38,105 -4,122 37,-80 54,-78 -14,50 17,74 29,58 17,107 40,-110 49,-93 26,-98 44,15 56,-134 36,138 22,-73 59,-117 45,-72 53,-94 54,-57 60,13 -18,37 16,-96 44,12 34,-116 52,-94 -29,150 37,27 -2,-56 32,-100 40,-105 36,113 -4,102 35,-88 38,86 26,92 35,-114 -17,168 8,82 51,-2 45,-118 45,-118 47,-119 45,-116 44,-117 46,-119 40,124 26,-98 -3,122 42,-72 35,-94 25,55 43,-72 39,-76 -18,-67 -29,121 -27,118 47,-68 43,-2 43,-76 -16,-147 28,118 38,-105 60,-155 60,-154 72,-56 -18,49 7,5 43,45 32,-91 -38,177 9,-1 7,-71 15,106 69,146 69,140 70,136 -4,-70 38,38 -17,-146 33,-110 30,35 34,-7 -17,168 64,-83 -3,116 37,-88 37,-87 37,-90 36,-88 37,-90 46,-90 44,-85 45,-89 45,-90 45,-88 44,-88 44,-89 44,-88 10,-8 40,-86 42,-85 39,-89 39,-89 42,-86 39,-87 42,-84 39,-88 38,-89 41,-86 40,-86 39,-89 34,-110 13,45 -6,29 22,-98 39,-92 46,3 34,78 -12,135 44,116 14,123 -19,-58 42,61 43,9 15,-24 14,9 10,-68 10,99 34,135 35,-3 54,48 52,5 30,40 -30,151 49,-68 37,-25 -19,169 34,-85 0,-90 34,130 5,-52 -17,169 41,-114 -6,144 29,-97 27,92 59,-156 42,-9 36,134 -25,47 -30,150 66,151 35,-98 24,-105 45,131 57,-154 58,-153 24,-75 20,100 33,-95 37,41 -40,175 35,-82 -6,36 36,-89 -7,-76 56,15 30,109 23,70 28,109 38,32 63,22 -20,170 26,120 33,-81 50,73 37,-93 37,8 -15,142 5,120 40,107 -18,-137 20,-76 34,131 46,-123 46,-91 33,-104 25,35 15,39 11,14 51,-3 38,37 -4,40 -8,-73 39,-123 29,81 5,73 23,89 26,89 -29,154 68,34 56,-161 27,78 15,146 30,-94 58,-152 43,-4 37,-110 47,83 13,109 65,-53 58,-135 58,-136 8,100 55,8 -20,-48 34,-97 47,-122 45,-98 45,66 36,-87 61,-147 53,64 58,18 41,-118 -16,-145 27,-79 45,-83 60,65 23,99 47,-62 37,-108 17,105 -22,143 5,-7 44,5 42,-122 -21,-175 39,-122 -16,136 43,-8 49,-124 -5,33 40,-122 -3,-57 51,7 51,7 39,-75 43,0 -15,168 47,-95 73,-56 32,5 -7,-39 26,118 3,-61 -29,148 45,130 40,-121 -21,-50 41,-83 41,-83 43,-82 26,-111 -8,36 -8,40 47,-123 8,-72 4,19 27,111 34,-115 33,-116 33,-112 33,-116 33,-115 33,-112 33,-116 37,-113 34,-116 -22,-49 -26,114 -26,114 52,86 9,-6 2,-76 7,4 -12,-45 19,101 37,-81 37,-83 37,-81 37,-82 32,66 -3,103 6,7 68,166 38,113 41,21 -29,-67 49,0 45,142 45,5 31,-81 35,115 36,-119 40,72 -54,-68 -41,175 40,-111 18,-95 -15,-139 -8,117 39,69 37,-96 34,-93 38,-95 38,-96 36,-93 36,-95 35,-96 34,-92 37,-93 37,-97 37,-95 36,-94 37,-97 45,136 44,135 56,21 -28,-66 68,12 11,119 52,-3 41,8 30,-85 -10,166 38,41 24,-16 23,-81 -32,-61 44,146 45,148 52,-174 13,-61 -15,-57 17,-63 56,-95 36,-78 56,-133 -19,-139 40,-79 42,-79 39,-80 41,-80 42,-79 33,-93 5,101 -12,14 12,-16 44,-90 -6,156 35,-79 0,7 37,-89 69,19 38,-1 -12,-51 4,-68 29,84 6,-67 -22,-50 66,58 52,36 52,9 25,85 40,-75 15,-92 33,105 35,-77 23,110 36,-5 41,123 7,134 31,-100 -10,106 32,-89 32,-89 44,14 -19,-42 37,42 37,-98 36,-101 34,-103 38,-99 38,-98 27,102 63,64 -21,165 45,-109 12,41 40,43 26,36 -14,-172 8,5 50,117 44,112 33,59 -43,-71 38,62 54,-101 30,94 -10,-56 27,-13 22,32 54,143 -29,153 -19,178 22,-74 6,6 40,-31 42,-73 39,-76 43,-72 42,-74 43,-72 9,-75 47,-93 3,73 68,20 35,76 35,26 14,79 -18,-149 -2,147 20,45 41,-96 44,-94 41,-95 43,-95 43,-95 -13,-60 -6,143 -7,-70 32,-84 60,111 18,55 -9,126 44,-70 45,-72 44,-73 36,95 -16,168 -16,167 -12,97 57,-7 68,135 60,-148 47,130 55,-119 43,-2 -20,128 8,123 33,-96 28,-17 71,148 69,161 72,129 62,118 72,114 35,-81 -24,35 66,-37 66,-36 37,27 -16,-70 37,25 23,111 17,-25 30,112 22,-72 36,-97 55,-7 52,-2 -15,-146 39,-99 27,32 -37,-64 43,-111 41,-111 42,-112 43,-109 42,-107 41,-107 44,-104 44,-108 31,76 49,21 17,77 22,-83 63,118 43,-6 55,-102 55,-160 44,4 48,107 -9,33 9,78 -3,37 3,37 0,-51 -4,-32 7,-8 31,117 1,-78 61,115 32,-107 32,-104 27,128 17,100 28,118 -20,29 -10,40 38,-111 31,97 30,-96 58,49 -33,-64 40,120 17,8 -16,-52 21,-74 55,24 51,23 41,-98 42,-97 41,-97 42,-99 9,123 -13,-56 39,64 2,31 37,-107 -6,12 31,-7 55,-127 -40,-71 28,110 48,-71 -11,-62 71,-51 52,-122 24,122 -7,156 42,107 21,102 55,36 59,-111 10,-65 -11,162 64,20 -11,-66 -8,128 -4,127 37,15 42,-104 41,-101 19,82 33,48 50,-2 48,-117 47,-103 44,-93 47,-91 44,-93 46,-90 45,-95 44,-94 -24,-65 62,74 18,-102 -8,131 38,-93 39,-90 39,-93 38,-90 37,-90 38,-92 38,-92 49,-64 41,43 -9,161 -10,161 -8,158 -10,162 26,55 62,65 43,69 24,55 35,-89 36,-85 34,-90 34,-88 36,-91 36,-87 35,-90 36,-86 35,-86 33,-88 34,-90 6,-55 -13,35 21,103 -24,31 18,121 39,23 -9,120 71,-52 71,-54 37,26 27,89 42,120 48,-79 7,47 33,109 -32,134 43,-103 38,26 35,-83 36,133 23,-12 45,2 44,2 -44,171 33,107 35,-4 45,2 27,56 43,6 -3,132 -8,-36 -8,-38 54,-130 49,-124 49,-124 51,59 -2,136 41,-105 36,135 20,37 -24,148 37,-106 27,94 50,-5 -14,143 15,103 47,-93 -3,-52 -25,131 1,104 -43,171 56,-98 42,60 -2,-50 55,-67 47,139 28,-83 17,100 39,41 21,57 48,-97 8,-5 37,24 6,102 16,78 41,118 -11,-61 55,-133 56,-133 64,54 -3,-40 6,38 -41,174 33,-108 41,21 40,44 38,-120 19,-102 -21,28 50,-100 -29,-51 12,103 37,-109 36,-109 36,-106 47,-120 47,-124 46,-123 45,-124 48,-123 44,-121 -13,167 13,-16 46,44 54,-92 -1,-53 5,8 40,39 36,-119 44,24 43,44 52,77 38,-89 32,100 18,-67 43,-85 45,-85 44,-85 44,-85 -33,148 40,-122 41,-124 40,-122 40,-122 -3,120 27,31 26,-80 21,-156 20,-156 66,112 30,-91 38,44 40,-4 33,-85 55,65 62,-50 34,-117 -41,-63 48,-123 -21,141 41,26 40,22 48,35 60,5 43,71 38,-112 35,-111 38,-113 31,-82 33,-83 32,-85 31,-84 31,-84 31,-84 31,-83 7,124 17,-62 -29,-49 47,33 52,-128 40,-107 0,-75 26,63 7,-72 42,-88 49,-118 43,22 33,-116 47,22 37,22 27,14 35,102 41,-105 65,178 19,-92 35,-80 34,-81 36,-81 34,-80 36,-81 -4,-70 12,-68 -4,134 41,24 28,-81 3,115 4,115 66,-39 22,-105 9,-83 22,82 -2,126 53,-169 36,-112 6,44 -2,-53 66,29 -6,22 57,41 44,5 32,-110 -9,125 -8,123 -10,123 25,9 -22,-43 2,99 21,1 47,90 -34,151 12,39 -5,124 33,-106 -6,134 -3,127 6,-77 41,1 33,97 40,-85 64,28 66,-38 29,80 22,70 30,44 54,45 40,-108 53,34 4,125 38,29 45,17 -2,29 32,51 37,-77 40,141 38,38 27,101 36,58 37,57 0,40 12,123 -15,-145 30,51 39,45 36,-114 61,-146 25,-76 24,-75 12,125 35,11 32,39 35,-76 44,-71 44,-71 44,-72 44,-70 60,-166 49,-68 -23,-42 68,130 42,126 32,-82 42,-75 27,105 26,8 18,-63 43,-3 16,-87 5,-2 25,108 17,105 1,-70 43,89 19,-100 -16,-55 66,143 69,112 56,-161 41,-75 13,5 41,1 43,134 16,-89 42,126 -5,30 48,22 30,35 28,69 40,37 36,-5 60,135 67,123 -3,-58 -37,-72 39,35 37,82 25,50 -9,179 42,14 40,27 45,-124 62,34 58,114 -30,137 21,95 17,102 58,40 19,77 26,112 18,-63 6,6 21,-76 2,111 32,-97 34,-97 28,-98 33,-99 32,-99 31,-96 32,-96 29,-101 35,-98 30,-96 35,-99 32,-99 31,-103 29,-95 33,-96 30,-95 31,-95 35,-99 30,-104 33,-98 33,-99 31,-104 34,-96 32,-96 33,-93 32,-98 34,-98 31,-97 33,-94 32,-95 31,-105 36,-98 60,20 36,-94 11,7 27,87 29,82 62,-7 32,4 68,-163 33,104 18,122 42,35 -6,120 -5,123 10,125 0,-67 6,125 -3,120 25,-76 -18,-40 19,-88 54,-2 10,105 57,-7 48,129 4,116 56,-7 29,100 11,104 -32,-52 -30,-54 57,15 35,27 44,8 0,43 -27,-56 -5,-38 27,93 41,36 -3,119 -21,-52 58,-136 47,120 56,-6 -9,149 41,121 27,61 17,104 46,-1 58,28 -15,41 -5,-37 64,-152 27,38 55,-8 12,54 -18,-51 34,36 34,-84 13,100 4,108 -35,-68 27,87 41,122 12,-17 27,53 2,40 53,41 56,-134 57,13 27,108 -1,-89 24,107 3,115 22,-80 42,101 39,102 40,64 33,-16 3,-78 17,-63 56,9 12,125 45,-113 47,-109 46,-106 45,-108 45,-114 9,-84 -23,-42 -23,-44 53,-93 22,72 21,71 47,-71 -4,33 51,6 32,-110 1,128 -2,-54 12,124 42,140 -7,109 11,-4 20,-75 19,103 53,141 26,56 28,-18 27,94 -16,47 11,72 19,-104 16,-97 64,-142 62,-142 63,-142 32,77 33,80 -14,-68 29,108 17,122 50,124 38,129 70,170 18,19 46,-99 45,-96 49,-95 44,-97 48,-97 47,-96 46,-96 47,-94 44,-98 44,-98 44,-95 44,-96 44,-96 47,-92 48,-96 43,-97 31,110 -34,23 36,108 25,117 38,-97 39,-95 39,-96 29,89 -29,135 -22,115 58,108 -42,-74 28,73 39,102 -35,-55 53,-132 35,-81 48,-123 -29,122 -27,120 47,25 48,23 -22,121 -20,44 52,-177 -16,-146 42,60 65,25 36,-76 78,16 2,-76 3,106 1,-77 22,70 9,125 10,99 10,99 39,100 34,51 56,-3 45,120 46,138 38,42 -40,-73 43,45 7,-74 50,127 55,-6 27,71 36,127 37,128 46,81 36,-84 -7,108 52,-10 -5,-67 26,127 40,26 10,-69 11,-63 37,46 31,61 29,58 40,48 30,56 34,57 63,30 16,0 28,54 31,52 8,9 9,105 21,97 5,10 49,-126 53,18 18,-90 3,115 23,98 2,128 18,100 53,-110 -21,-56 42,-103 36,-105 40,-105 39,-102 40,-107 40,-105 40,-99 38,-103 36,-105 41,-100 39,-106 40,-101 41,-103 41,-103 42,-104 57,106 40,70 35,132 7,40 44,13 40,21 38,31 14,-11 10,-76 23,-78 53,-4 45,14 39,30 32,6 28,91 15,36 59,-94 46,123 -27,-109 50,16 -42,172 18,-88 -30,-57 -19,-174 52,-127 44,-93 27,55 54,11 5,97 44,28 17,-24 -28,-54 59,-123 48,24 -44,-176 41,72 15,77 37,137 39,-120 42,78 26,-79 39,25 56,-120 -1,121 33,-86 34,-86 35,-86 35,-85 34,-86 34,-82 31,-89 29,-82 33,-85 31,-90 34,-84 53,69 4,96 45,141 32,-81 0,-77 -23,118 1,99 39,-113 39,-115 39,-112 46,-122 20,58 33,-106 31,-110 31,-111 34,-107 26,-82 41,28 -30,146 30,-6 53,-122 12,99 48,-120 28,-82 27,-80 28,-82 27,-81 29,-81 28,-82 30,102 39,-7 26,109 36,-119 54,-132 46,-84 63,-20 -27,-59 27,2 31,118 21,107 -22,148 -9,-140 -31,30 5,97 50,83 7,80 8,81 46,1 45,136 40,30 57,125 -12,44 48,-66 17,-3 -12,26 35,-120 62,26 36,-106 67,64 26,106 37,25 35,-78 11,119 -14,127 -7,-48 3,20 23,-75 -28,23 40,-76 28,70 -29,168 36,10 42,-75 -17,128 40,-76 47,-68 46,-68 46,-69 11,122 -6,12 1,128 4,117 15,-23 -22,-64 -1,127 57,-111 30,-88 55,10 -36,149 6,-77 48,134 37,5 -33,150 43,12 52,21 66,-168 38,70 -7,-80 36,5 18,-74 -43,-65 69,-166 58,23 33,102 -10,-76 -2,14 9,16 71,-118 -6,-50 -6,31 52,94 41,44 -16,-146 36,30 -17,-138 28,95 -3,32 41,34 -21,55 25,44 31,76 24,57 36,23 -9,-140 -24,145 37,51 53,21 55,-133 56,-132 32,-4 2,-77 -24,150 25,62 8,28 -24,145 37,97 4,42 -45,169 21,-78 35,-1 -31,146 16,-61 48,-4 49,142 62,159 12,13 9,12 54,-9 33,140 66,26 43,83 6,103 -18,-71 58,-135 -15,50 24,23 18,-65 61,108 45,0 19,-69 49,126 -18,-179 -17,179 -17,-179 23,90 24,89 -1,-81 1,121 4,-77 3,-73 2,-75 32,12 -18,-179 20,6 38,21 65,52 8,-74 6,-72 44,142 32,-2 34,100 50,13 15,49 2,-157 37,67 -13,16 -15,13 15,-84 28,-8 17,-63 31,3 38,91 24,-74 12,-73 45,6 28,10 -14,-141 -25,-50 18,-69 -52,-72 4,127 20,-91 32,76 47,133 24,-99 17,-95 18,-102 29,-101 13,22 12,25 0,29 13,122 12,122 40,65 -27,-65 -13,177 -1,122 6,73 48,68 18,78 57,16 35,6 7,117 28,35 53,7 50,-123 41,72 -22,-55 24,-75 -11,36 26,56 46,134 -3,-42 33,7 40,31 12,121 31,69 36,6 0,33 -21,-139 52,19 65,21 29,72 21,70 -6,24 -18,-49 10,9 -16,-72 -41,-73 -52,-58 49,25 19,98 52,11 12,78 3,44 5,46 36,72 35,72 -5,-81 -9,-76 12,80 37,71 31,62 63,120 64,122 -34,120 32,62 37,69 36,1 25,-112 57,21 33,66 -11,29 23,94 -35,-59 47,32 20,104 50,-74 -22,114 21,-97 -1,73 19,56 10,138 41,32 -3,-80 46,6 47,10 10,32 20,96 32,-10 13,30 14,25 -32,152 32,130 -8,114 -7,114 -36,138 -6,-78 19,-74 3,117 -13,142 61,13 27,53 49,0 37,-7 29,-10 -12,20 -15,12 -10,20 -17,16 -28,-64 39,23 -16,-6 -33,150 -30,153 -7,21 23,-74 22,-81 -14,-171 44,143 -19,-170 39,45 1,113 0,112 67,23 47,-56 -15,23 22,102 52,16 57,-79 14,21 -15,-39 8,-80 28,-114 46,19 63,19 6,47 -17,141 39,29 39,49 48,-3 41,113 45,125 28,-111 -7,-79 -3,10 -1,167 1,35 -21,130 27,-77 34,8 62,14 29,0 21,-71 26,96 -16,-142 25,80 49,20 37,6 44,3 39,66 61,22 32,110 55,53 23,121 43,17 63,11 67,87 31,-114 38,100 26,55 34,3 35,8 54,14 33,6 38,69 31,27 34,10 34,9 35,47 34,1 66,88 47,6 47,-2 64,10 0,18 15,44 62,90 36,37 14,124 35,1 46,21 27,68 29,35 70,68 31,64 32,64 57,48 44,21 34,0 46,10 -23,-47 31,28 30,50 -11,131 43,18 49,-59 49,28 51,137 55,10 17,-7 48,26 29,83 10,11 19,94 59,14 51,3 26,-98 27,-100 18,-88 31,-90 -3,133 -28,124 6,81 49,-4 -24,31 30,-91 27,86 8,-72 36,140 22,114';
