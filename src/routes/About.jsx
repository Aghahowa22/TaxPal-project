import React, { useState } from "react";

const About = () => {
  const [inputValue, setInputValue] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const [sum, setSum] = useState('')

  const sumBtn = () => {
    // 20 percent of inputvalue = input value / 5
    const income = parseFloat(inputValue);


     if(income <= 800000){
      alert("you are not taxable under the new taxt law")
     }else{
       const rent = parseFloat(inputValue2);
       const rentPercent = rent / 5;
       const newIcome = income - rentPercent;

       setSum(newIcome);
     }
      
  }

  return (
    <div>
      <div>
        <div>
          <h1>input 1</h1>
          <input
            type="number"
            className="border"
            onChange={(e) => {setInputValue(e.target.value)}}
            value={inputValue}
            placeholder="enter annual income"
          />
          <h1>input2</h1>
          <input
            type="number"
            className="border"
            onChange={(e) => {
              setInputValue2(e.target.value);
            }}
            value={inputValue2}
            placeholder="enter rent"
          />
        </div>
        <button onClick={sumBtn} className="border my-2">answer</button>
        <p>new taxable income after considering rent: {sum}</p>
      </div>
    </div>
  );
};

export default About;
