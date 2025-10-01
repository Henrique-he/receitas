import { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import AdicionarReceitas from "../componentes/AdicionarReceitas";


export default function Receitas({navegar}) {
    const [view, setView] = useState ('lista')
    const [receitas, setReceitas] = useState ([])

    
    return (
        <View>
            <ScrollView>
            <view>
                 <TouchableOpacity onPress={() => navegar('home')}>
                <image source= {require('../assets/arrow-bg.png')} />
            </TouchableOpacity>

                  <Text>RECEITAS</Text>
            </view>

            {(view === 'lista') ? (
                <view>
                    
            <TouchableOpacity onPress={() => setView('formulario')}>
                <text>
                    Adicionar Receita
                </text>
            </TouchableOpacity>

                {(receitas.length === 0) ? (
                    <text>Nenhuma Receita Cadastrada!</text> 
                ) : ( 
                    <view>
                    </view>
                )}
                </view>
            ) : (
                <view>
                    <AdicionarReceitas />
                </view>
            )}
           
            </ScrollView>
        </View>
    )
}