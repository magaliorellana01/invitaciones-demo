export const linkWhatsapp = (mensaje, numero = import.meta.env.VITE_WHATSAPP) => {
  const limpio = String(numero ?? '').replace(/\D/g, '')
  const base = limpio ? `https://wa.me/${limpio}` : 'https://wa.me/'
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base
}
