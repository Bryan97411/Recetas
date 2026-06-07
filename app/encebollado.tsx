import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
export default function Encebollado() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Encebollado</Text>
                <Image source={require('../assets/images/encebollado.jpg')} style={styles.image} />
            </View>
            <View style={styles.card}>
                <Text style={styles.IngredientsTitle}>INGREDIENTES</Text>

            <Text style={styles.texto}>• 2 libras de Albacora fresca (o Atún)</Text>
            <Text style={styles.texto}>• 1 libra de Yuca cortada en trozos</Text>
            <Text style={styles.texto}>• 3 Cebollas coloradas (moradas)</Text>
            <Text style={styles.texto}>• 2 Tomates maduros y 1 Pimiento verde</Text>
            <Text style={styles.texto}>• 4 Dientes de ajo machacados</Text>
            <Text style={styles.texto}>• 1 Manojo de cilantro (hierbita)</Text>
            <Text style={styles.texto}>• 2 Cucharadas de comino y 1 de pimentón</Text>
            <Text style={styles.texto}>• Jugo de 3 limones (para el curtido)</Text>
            <Text style={styles.texto}>• Sal, pimienta y aceite al gusto</Text>
            <Text style={styles.texto}>• Para acompañar: Chifles, tostado o canguil</Text>
            </View>
            <View style={styles.card}>

            <Text style={styles.subtitulo}>PREPARACIÓN</Text>

            <Text style={styles.texto}>1. Preparar un curtido rápido con una cebolla picada en plumas, el jugo de limón, un chorrito de aceite y sal.</Text>
            <Text style={styles.texto}>2. En una olla grande, hacer un refrito con el aceite, las otras dos cebollas, el tomate, el pimiento, el ajo, el comino, el pimentón y sal.</Text>
            <Text style={styles.texto}>3. Añadir el agua y el manojo de cilantro. Cuando hierva, agregar la albacora y cocinar por 15-20 minutos hasta que esté tierna.</Text>
            <Text style={styles.texto}>4. Retirar el pescado, dejarlo enfriar y separarlo en lonjas medianas.</Text>
            <Text style={styles.texto}>5. Retirar el cilantro de la olla. Sacar los vegetales (cebolla, tomate, pimiento) con un poco de caldo, licuarlos bien, colarlos y devolverlos a la olla.</Text>
            <Text style={styles.texto}>6. Agregar las yucas al caldo y cocinarlas hasta que estén suaves. Luego, retirarlas, quitarles la hebra central y picarlas en cubos.</Text>
            <Text style={styles.texto}>7. Para servir, colocar en un plato hondo una base de yuca, encima las lonjas de pescado, cubrir con el caldo hirviendo y coronar con el curtido de cebolla. Acompañar con chifles.</Text>
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f98ee9',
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
        marginBottom: 6,
        lineHeight: 22,
    },

});
