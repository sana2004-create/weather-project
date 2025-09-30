import './App.css';

// material ui
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import NightsStayIcon from '@mui/icons-material/NightsStay';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
// hooks
import { useEffect ,useState} from 'react';
// External library
import axios from 'axios'
import moment from 'moment';


import "moment/min/locales";
import { useTranslation } from 'react-i18next';

// Redux
import { useSelector, useDispatch } from 'react-redux';

import { fetchWeather } from './features/weatherSlice';
moment.locale("ar");


function App() {
  const dispatch =useDispatch();
  const isloading =useSelector((state)=>{
    return state.isLoding;
  });
  const temp =useSelector((state)=>{
 console.log('useSelector is',state)
    return state.result.weather;
  })
   
  const [local,setLocal]=useState("ar")
  const {t,i18n}=useTranslation();
  const [timeAndDate,setTimeAndDate]=useState("")

  
  // funcrion 
function handelChangeLanguage(){
  if(local === "ar"){
    setLocal("en")
  
    i18n.changeLanguage("en")
    moment.locale("en")
  }else{
    setLocal("ar");
    i18n.changeLanguage("ar");
    moment.locale("ar")
  }
     setTimeAndDate( moment().format('MMMM Do YYYY, h:mm:ss a'))
   
    // i18n.changeLanguage("en");
    // moment.locale("en")
}
  useEffect(()=>{
    console.log('calling fetch weather in app useEffect')
    dispatch(fetchWeather())
  i18n.changeLanguage(local)
     setTimeAndDate( moment().format('MMMM Do YYYY, h:mm:ss a'))
    console.log("useEffect")
    axios.get('https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=ab9fc1321ca3962f2f7e2ddd000bd097')

    // handle success
  
    //   // console.log(degree,min,max,discription,icon)
    //   setTemp({
    //     number:degree,
    //     discription:discription,
    //     min:min,
    //     max:max,
    //     icon:`https://openweathermap.org/img/wn/${icon}@2x.png`,
    //   })
    // //  console.log(response.data);
 


  
  
  },[])
  return (
    <div className="App" >
      {/* containt container */}
     <div style={{width:"100%",height:"100vh",justifyContent:"center",alignItems:"center",display:"flex"}}>
       <Container maxWidth="sm" >
        
       {/* Card */}
         <div 
         dir={local=="ar"?"rtl":"ltr"}
         style={{background:"rgb(28 52 91 /36% )",
          color:"white",padding:"10px",height:"350px",
          borderRadius:"0px 15px",
          }}>
        {/* City &time */}
          <div
          dir={local=="ar"?"rtl":"ltr"}
           style={{display:"flex",justifyContent:"start"}}>
             <div>
              <Typography variant="h3" style={{marginRight:"20px"}}>
             {  t("Riyad")}
              </Typography>
             </div>
             <div>
              <Typography variant="h5" style={{marginRight:"20px",justifyContent:"center",justifyItems:"center",marginTop:"40px"}}>
                {timeAndDate}
              </Typography>
             </div>
        </div>
         {/* ==City &time== */}
         <hr/>
        {/* Degree & discription */}
      <div style={{display:"flex",justifyContent:"space-around"}}>
        <div>
           {/* degree */}
          
         <div>
            <Typography variant="h1" style={{textAlign:"right"}}>
                
                 <div style={{display:"flex",justifyContent:"center"}}>
                  {t(temp.number)}
                      <div>
                        {
                        isloading ? (
                        <CircularProgress style={{color:'white'}} />
                          )
                          :("")
                        
                         }
                        
                      </div>
                      <div>
                        <img src={temp.icon} alt='' />
                          
                         
                      </div>

                 </div>
              </Typography>
         </div>
         {/* ==degree== */}
         {/* discrip */}
            <div  >
            <Typography variant="h6" >
                {t(temp.discription)}
              </Typography>
         </div>
         {/* ==discrip== */}
         {/* main &max */}
         <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h5> {t("الصغرى")}: {temp.min}</h5>
          <h5 style={{margin:"0px 5px"}}>|</h5>
          <h5> {t("الكبرى")}:{temp.max}  </h5>
         </div>
         {/* ==main &max== */}
        </div>
        {/* ==Degree & discription== */}
        
        <NightsStayIcon sx={{ fontSize: 140 }}  />
      </div>
        </div>

       {/* ==Card==*/}
       {/* Translet button */}
         <div>
          <Button variant="text"
           onClick={handelChangeLanguage}
          style={{
            color:"white",
            display:"flex",
            justifyContent:"end"
          }}>
            {local =="en" ? "arabic" :"انجليزي"}
          </Button>
         </div>
      {/* ==Translet button ==*/}
       
       </Container>
      </div>
      {/* ==containt container ==*/}
    </div>
  );
}

export default App;
