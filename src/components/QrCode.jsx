import { useState } from "react"


export const QrCode = () => {
    const[img,setImg]=useState("./src/assets/img/main_img.png")
    const[data,setData]=useState("")
    const[size,setSize]=useState("150")

    function generate(){
       const url=`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`;
       setImg(url);
    }
    function download_qr(){
  

      const link=document.createElement("a")
      link.href=img;
      link.download="qr_code.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);


    }
  return (
    <div className="container">
        <h2>QR CODE GENERATOR</h2>
        <img src={img} alt="main" />
        <div className="datas">
            <label htmlFor="data">Data for QR code:</label>
            <input type="text" value={data}  onChange={(e) => setData(e.target.value)} placeholder="Enter data for QR code" />
            <label htmlFor="data">Image Size(e.g.,150):</label>
            <input type="number" value={size} onChange={(e) => setSize(e.target.value)} placeholder="Enter image size"/>
            <div className="buttons">
                <button className="Gen" onClick={generate}>Generate QR Code</button>
                <button onClick={download_qr}>Download QR Code</button>
            </div>
              <footer>
                <p>Designed by <span>Thara</span></p>
              </footer>
        </div>
    </div>
  )
}
