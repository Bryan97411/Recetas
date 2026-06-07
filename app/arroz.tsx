import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
export default function Arroz() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
            <Text style={styles.title}>Arroz con Pollo</Text>
            <Image source={require('../assets/images/arroz.jpg')} style={styles.image} />  
            </View>
            <View style={styles.card}>
            <Text style={styles.IngredientsTitle}>INGREDIENTES</Text>
            <Text style={styles.texto}>• 1 pollo entero cortado en piezas</Text>
            <Text style={styles.texto}>• 2 tazas de arroz</Text>
            <Text style={styles.texto}>• 1 cebolla picada</Text>
            <Text style={styles.texto}>• 2 dientes de ajo picados</Text>
            <Text style={styles.texto}>• 1 pimiento rojo picado</Text>
            <Text style={styles.texto}>• 1 tomate picado</Text>
            <Text style={styles.texto}>• 4 tazas de caldo de pollo</Text>
            <Text style={styles.texto}>• 1 taza de guisantes</Text>
            <Text style={styles.texto}>• Sal, pimienta y aceite al gusto</Text>
            </View>
            <View style={styles.card}>
            <Text style={styles.subtitulo}>PREPARACIÓN</Text>
            <Text style={styles.texto}>1. En una olla grande, calentar el aceite y dorar las piezas de pollo hasta que estén bien cocidas. Retirar y reservar.</Text>
            <Text style={styles.texto}>2. En la misma olla, sofreír la cebolla, el ajo, el pimiento y el tomate hasta que estén tiernos.</Text>
            <Text style={styles.texto}>3. Agregar el arroz y mezclar bien para que se impregne con los sabores.</Text>
            <Text style={styles.texto}>4. Añadir el caldo de pollo, sal y pimienta al gusto. Llevar a ebullición, luego reducir el fuego, tapar y cocinar a fuego lento durante 20 minutos.</Text>
            <Text style={styles.texto}>5. Agregar los guisantes y las piezas de pollo reservadas, mezclar suavemente, tapar y cocinar por 10 minutos más o hasta que el arroz esté tierno y el pollo bien cocido.</Text>
            <Text style={styles.texto}>6. Servir caliente y disfrutar de este delicioso arroz con pollo.</Text>
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,    
        padding: 16,
        backgroundColor: '#88e7fc',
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