
import { useEffect , useState} from 'react'

import './App.css'

function App() {
  const [dataprayer , setDataprayer] = useState({})
  const [dateHijri, setDateHijri] = useState('');
  const [city , setCity] = useState("Khartoum")

 const states = [
  { name: "ولاية الخرطوم", value: "Khartoum" },

  { name: "ولاية الجزيرة", value: "Wad%20Madani" },

  { name: "ولاية البحر الأحمر", value: "Port%20Sudan" },

  { name: "ولاية نهر النيل", value: "Atbara" },

  { name: "الولاية الشمالية", value: "Dongola" },

  { name: "ولاية كسلا", value: "Kassala" },

  { name: "ولاية القضارف", value: "Gedaref" },

  { name: "ولاية سنار", value: "Sennar" },

  { name: "ولاية النيل الأبيض", value: "Kosti" },

  { name: "ولاية النيل الأزرق", value: "Ed%20Damazin" },

  { name: "ولاية شمال كردفان", value: "El%20Obeid" },

  { name: "ولاية جنوب كردفان", value: "Kadugli" },

  { name: "ولاية غرب كردفان", value: "Al%20Fula" },

  { name: "ولاية شمال دارفور", value: "El%20Fasher" },

  { name: "ولاية جنوب دارفور", value: "Nyala" },

  { name: "ولاية شرق دارفور", value: "El%20Daein" },

  { name: "ولاية وسط دارفور", value: "Zalingei" },

  { name: "ولاية غرب دارفور", value: "El%20Geneina" }
];


  

  

  useEffect(() => {
  const fetchprayerTimes = async () => {
  try {
    const response = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Sudan&method=2`);
    const data_Prayer = await response.json();
    setDateHijri(data_Prayer.data.date.hijri.date);
    setDataprayer(data_Prayer.data.timings);
  } catch (error) {
    console.error('Error fetching prayer times:', error);
  }
};

fetchprayerTimes()


  }, [city])

  const formatTime = (time) => {
    if (!time) return '00:00';

    const [hours, minutes] = time.split(':').map(Number);
    let period = hours >= 12 ? 'م' : 'ص';

    return `${hours % 12 || 12}:${minutes < 10 ? '0' + minutes : minutes} ${period}`;
  }


  return (
   <section>

    <div className="continer">

      <div className="top">
        <div>
          <h1>المدينه</h1>


              <select onChange={(e) => setCity(e.target.value)}>
                {states.map(state => (
                   <option key={state.value} value={state.value}>
                      {state.name}
                   </option>
                      ))}
              </select>

    
            
        </div>

       <div>
        <h1>التاريخ</h1>
        <h1>
        {dateHijri}
        </h1>
       </div>

      </div>


      <div className="bottom">

        <div className="pray">

          <h4>الفجر :</h4>
          <p>
            {formatTime(dataprayer.Fajr)}
          </p>

        </div>

        <div className="pray">

          <h4>الظهر :</h4>
          <p>
            {formatTime(dataprayer.Dhuhr)}
          </p>

        </div>

        <div className="pray">

          <h4>العصر :</h4>
          <p>
            {formatTime(dataprayer.Asr)}
          </p>

        </div>

        <div className="pray">

          <h4>المغرب :</h4>
          <p>
            {formatTime(dataprayer.Maghrib)}
          </p>

        </div>

        <div className="pray">

          <h4>العشاء :</h4>
          <p>
            {formatTime(dataprayer.Isha)}
          </p>

        </div>

      </div>

    </div>

   </section>
  )
}

export default App
