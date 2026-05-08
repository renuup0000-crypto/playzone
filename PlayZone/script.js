// Funcionalidad simple de Carrito (solo para demostración)
let total = 0;
const totalElement = document.getElementById('total-price');

document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Obtener el precio del producto (se usa un valor fijo para el ejemplo)
            const priceText = button.closest('.product-card').querySelector('.price').textContent;
            
            // Limpiar el texto y convertir a número (ejemplo simple, no robusto)
            let priceValue = 0;
            if (priceText.includes('14.999')) {
                priceValue = 14999;
            } else if (priceText.includes('9.500')) {
                priceValue = 9500;
            } else if (priceText.includes('19.900')) {
                priceValue = 19900;
            }

            total += priceValue;
            totalElement.textContent = `$${total.toLocaleString('es-AR')} ARS`;

            alert(`Producto añadido. Total actual: $${total.toLocaleString('es-AR')} ARS`);
        });
    });
});


/**
 * Función de Ejemplo para el botón de MercadoPago
 * * NOTA: Esta función es solo un PLACEHOLDER.
 * La integración real requiere:
 * 1. Un backend (servidor) para crear la "Preferencia de Pago".
 * 2. El SDK de MercadoPago (front-end) para redirigir o mostrar el botón.
 */
function iniciarMercadoPago() {
    if (total === 0) {
        alert("¡Tu carrito está vacío! Añade un juego para pagar.");
        return;
    }
    
    console.log(`Iniciando proceso de pago para $${total.toLocaleString('es-AR')} ARS`);

    // **Aquí es donde iría la llamada a tu API de backend
    //    para generar la preferencia de pago de MercadoPago.**
    
    alert("Redirigiendo a MercadoPago... (Esto es un ejemplo, se requiere integración con el SDK)");
    // window.location.href = "URL_DE_PAGO_GENERADA_POR_MERCADOPAGO";
}