// ============================================
// 📦 ARCHIVO DE PRODUCTOS - SHOPNOW
// ============================================
// Aquí puedes agregar, editar o eliminar productos fácilmente
// Solo copia y pega un producto existente y cambia los valores

const products = [
    // ========== PRODUCTO 1 ==========
    {
        id: 1, // ⚠️ IMPORTANTE: Cada producto debe tener un ID único (1, 2, 3, 4, etc.)
        name: "Camiseta Básica Premium", // Nombre del producto
        price: 39900, // Precio actual (sin puntos ni comas, solo números)
        oldPrice: 79900, // Precio anterior (tachado) - Si no hay descuento, pon: null
        discount: 50, // Porcentaje de descuento (solo el número, sin %)
        
        // URL de la imagen del producto (puedes usar URLs de internet o rutas locales)
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        
        // Categoría: "clothing", "electronics", "home", "beauty", "sports"
        category: "clothing",
        
        rating: 4.5, // Calificación de 1 a 5 estrellas
        reviews: 234, // Número de reseñas
        
        // Colores disponibles (código hexadecimal)
        colors: ["#000000", "#FFFFFF", "#FF6B35"],
        
        // Tallas disponibles (puedes poner lo que quieras: S, M, L, números, etc.)
        sizes: ["S", "M", "L", "XL"],
        
        stock: 45, // Cantidad disponible en inventario
        
        // Etiquetas que aparecen en la tarjeta: "hot", "new", "discount"
        badges: ["hot", "discount"],
        
        // Mensaje de urgencia (opcional) - Si no quieres mensaje, pon: null
        urgency: "¡Solo quedan 5 unidades!"
    },

    // ========== PRODUCTO 2 ==========
    {
        id: 2,
        name: "Auriculares Bluetooth Pro",
        price: 89900,
        oldPrice: 159900,
        discount: 44,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category: "electronics",
        rating: 4.8,
        reviews: 567,
        colors: ["#000000", "#FFFFFF"],
        sizes: null, // Si no tiene tallas, pon: null
        stock: 23,
        badges: ["hot", "discount"],
        urgency: "¡Últimas unidades!"
    },

    // ========== PRODUCTO 3 ==========
    {
        id: 3,
        name: "Vestido Floral Verano",
        price: 59900,
        oldPrice: 99900,
        discount: 40,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500",
        category: "clothing",
        rating: 4.6,
        reviews: 189,
        colors: ["#FFE66D", "#4ECDC4", "#FF6B35"],
        sizes: ["XS", "S", "M", "L"],
        stock: 67,
        badges: ["new", "discount"],
        urgency: null
    },

    // ========== PRODUCTO 4 ==========
    {
        id: 4,
        name: "Smart Watch Deportivo",
        price: 129900,
        oldPrice: 249900,
        discount: 48,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "electronics",
        rating: 4.7,
        reviews: 423,
        colors: ["#000000", "#FF6B35"],
        sizes: null,
        stock: 12,
        badges: ["hot", "discount"],
        urgency: "¡Oferta termina hoy!"
    },

    // ========== PRODUCTO 5 ==========
    {
        id: 5,
        name: "Zapatillas Running",
        price: 149900,
        oldPrice: 249900,
        discount: 40,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        category: "sports",
        rating: 4.9,
        reviews: 892,
        colors: ["#FFFFFF", "#000000", "#FF6B35"],
        sizes: ["38", "39", "40", "41", "42"],
        stock: 34,
        badges: ["hot"],
        urgency: null
    },

    // ========== PRODUCTO 6 ==========
    {
        id: 6,
        name: "Set de Maquillaje Profesional",
        price: 79900,
        oldPrice: 139900,
        discount: 43,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
        category: "beauty",
        rating: 4.4,
        reviews: 345,
        colors: null,
        sizes: null,
        stock: 56,
        badges: ["discount"],
        urgency: null
    },

    // ========== AGREGAR MÁS PRODUCTOS AQUÍ ==========
    // Solo copia uno de los productos de arriba, pégalo aquí abajo
    // y cambia los valores. ¡Así de fácil!
    
    /* 
    PLANTILLA PARA COPIAR Y PEGAR:
    
    {
        id: 7, // ⚠️ Cambia el ID (debe ser único)
        name: "Nombre del Producto",
        price: 50000,
        oldPrice: 100000, // o null si no hay descuento
        discount: 50,
        image: "URL_DE_LA_IMAGEN",
        category: "clothing", // clothing, electronics, home, beauty, sports
        rating: 4.5,
        reviews: 100,
        colors: ["#000000", "#FFFFFF"], // o null
        sizes: ["S", "M", "L"], // o null
        stock: 25,
        badges: ["hot", "new", "discount"], // Puedes usar uno, varios o ninguno
        urgency: "¡Mensaje de urgencia!" // o null
    },
    
    */

];

// ⚠️ NO BORRES ESTA LÍNEA - Es necesaria para que funcione
if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}