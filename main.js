// Basic interactions: subscribe + contact (simulated)
document.addEventListener('DOMContentLoaded', function(){
  const subscribeForm = document.getElementById('subscribeForm');
  if(subscribeForm){
    subscribeForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('subscribeEmail');
      if(email && email.checkValidity()){
        document.getElementById('subscribeMsg').style.display = 'block';
        subscribeForm.reset();
        setTimeout(()=>document.getElementById('subscribeMsg').style.display='none',4000);
      } else email.reportValidity();
    });
  }

  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      if(!contactForm.checkValidity()){
        contactForm.classList.add('was-validated');
        return;
      }
      document.getElementById('contactSuccess').style.display='block';
      contactForm.reset();
      setTimeout(()=>document.getElementById('contactSuccess').style.display='none',4000);
    });
  }
});
