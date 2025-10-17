document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    const text = btn.getAttribute('data-copy');
    navigator.clipboard.writeText(text).then(() => {
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => btn.textContent = original, 1500);
    });
  });
});

document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', () => {
  alert('Connect to CrypticMC.cfd in your Minecraft launcher or client ig!');
  });
});
