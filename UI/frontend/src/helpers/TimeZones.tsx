
const Timezones = () => {
    return [
      {
        "value": "Dateline Standard Time",
        "abbr": "DST",
        "offset": -12,
        "isdst": false,
        "text": "(UTC-12:00) International Date Line West",
        "utc": ["Etc/GMT+12"]
      },
      {
        "value": "UTC-11",
        "abbr": "U",
        "offset": -11,
        "isdst": false,
        "text": "(UTC-11:00) Coordinated Universal Time-11",
        "utc": [
          "Etc/GMT+11",
          "Pacific/Midway",
          "Pacific/Niue",
          "Pacific/Pago_Pago"
        ]
      },
      {
        "value": "Hawaiian Standard Time",
        "abbr": "HST",
        "offset": -10,
        "isdst": false,
        "text": "(UTC-10:00) Hawaii",
        "utc": [
          "Etc/GMT+10",
          "Pacific/Honolulu",
          "Pacific/Johnston",
          "Pacific/Rarotonga",
          "Pacific/Tahiti"
        ]
      }
    ];
  };
  
  // This function takes an abbreviation and returns the matching timezone object
  const getTimezoneDataByAbbr = (abbr: string) => {
    const timezones = Timezones();
    return timezones.find(tz => tz.abbr === abbr);
  };
  
  // Export the getTimezoneDataByAbbr function
  export { getTimezoneDataByAbbr };