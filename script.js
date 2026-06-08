window.addEventListener("load",()=>{

    setTimeout(()=>{
    
    document.getElementById("loader")
    .style.display="none";
    
    },2500);
    
    });
    
    const reviews =
    document.querySelectorAll(".review");
    
    let current = 0;
    
    setInterval(()=>{
    
    reviews[current]
    .classList.remove("active");
    
    current++;
    
    if(current >= reviews.length){
    
    current = 0;
    
    }
    
    reviews[current]
    .classList.add("active");
    
    },3000);
    
    document
    .getElementById("orderForm")
    .addEventListener("submit",function(e){
    
    e.preventDefault();
    
    const nama =
    document.getElementById("nama").value;
    
    const alamat =
    document.getElementById("alamat").value;
    
    const layanan =
    document.getElementById("layananSelect").value;
    
    const keluhan =
    document.getElementById("keluhan").value;
    
    const pesan =
    `Halo Admin RO TECH
    
    Nama : ${nama}
    Lokasi : ${alamat}
    Layanan : ${layanan}
    Keluhan : ${keluhan}`;
    
    window.open(
    `https://wa.me/628991348306?text=${encodeURIComponent(pesan)}`,
    "_blank"
    );
    
    });