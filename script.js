
function handleForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message){
    alert('Please fill all fields.');
    return;
  }
  const subject = encodeURIComponent('VERLO demo request from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  // open mail client
  window.location.href = `mailto:hello@verlo.com?subject=${subject}&body=${body}`;
}
