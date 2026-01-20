document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
    });
});
  
  //navabar
  window.addEventListener('scroll',()=>{
    const navbar= document.querySelector('.navbar');
    window.scrollY>50 ?
    navbar.style.backgroundColor = 'rgba(10,10,10,0.98)': navbar.style.backgroundColor='rgba(10,10,10,0.95)';
  });
  

  //form

  const form = document.getElementById("contact-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // stop page reload

    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        alert("✅ Message sent successfully!");
        form.reset();
      } else {
        alert("❌ Failed to send message. Try again!");
      }
    } catch (error) {
      alert("⚠️ Error! Please check your internet connection.");
    }
  });
