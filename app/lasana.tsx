import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
export default function Lasana() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
            <Text style={styles.title}>Lasaña</Text>
            <Image source={require('../assets/images/lasana.jpg')} style={styles.image} />
            </View>
            <View style={styles.card}>
            <Text style={styles.IngredientsTitle}>INGREDIENTES</Text>
            <Text style={styles.texto}>• 500g de carne molida</Text>
            <Text style={styles.texto}>• 1 cebolla picada</Text>
            <Text style={styles.texto}>• 2 dientes de ajo picados</Text>
            <Text style={styles.texto}>• 400g de salsa de tomate</Text>
            <Text style={styles.texto}>• 12 láminas de lasaña</Text>
            <Text style={styles.texto}>• 200g de queso mozzarella rallado</Text>
            <Text style={styles.texto}>• 100g de queso parmesano rallado</Text>
            <Text style={styles.texto}>• Sal y pimienta al gusto</Text>
            </View>
            <View style={styles.card}>

            <Text style={styles.subtitulo}>PREPARACIÓN</Text>

            <Text style={styles.texto}>1. Precalentar el horno a 180°C.</Text>
            <Text style={styles.texto}>2. En una sartén grande, cocinar la carne molida con la cebolla y el ajo hasta que esté dorada. Agregar la salsa de tomate, sal y pimienta, y cocinar a fuego lento por 15 minutos.</Text>
            <Text style={styles.texto}>3. En una fuente para horno, colocar una capa de salsa de carne, luego una capa de láminas de lasaña, y repetir hasta terminar con una capa de salsa. Espolvorear con mozzarella y parmesano.</Text>
            <Text style={styles.texto}>4. Hornear durante 30-40 minutos o hasta que el queso esté dorado y burbujeante. Dejar reposar 10 minutos antes de servir.</Text>
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,        
        padding: 16,
        backgroundColor: '#b8f048',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 16,   
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginBottom: 12,
    },
    card: {
        backgroundColor: '#fff',
        padding: 8,
        borderRadius: 10,
        marginBottom: 12,
        // optional shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        // elevation for Android
        elevation: 2,
    },
    IngredientsTitle: {     
        fontSize: 20,
        fontWeight: '600',
        marginTop: 12,
        marginBottom: 8,    
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 8,
    },
    texto: {
        fontSize: 16,
        marginBottom: 8,
    },
});