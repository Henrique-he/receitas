import { StyleSheet, Text, View, TouchableOpacity, Button } from 'react-native'

export default function Home({navegar}) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Bem vindo!
            </Text>

            <TouchableOpacity style={styles.Button} onPress={() => navegar('receitas')}>
                <Text style={styles.TextButton}>Ver Receitas</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f8f8',
        padding: 20
    },
    title: {
        fontsize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
    },
    Button: {
        backgroundColor: '#435cf9ff',
        padding: 15,
        borderRadius: 10
    },
    TextButton: {
        color: '#fff',
        fontsize: 18,
        fontWeight: 'bold'
    }
})