

import { Image, ScrollView, Text, View, TouchableOpacity,StyleSheet } from "react-native";
import { useState } from "react";

export const Requisicao = () => {
    const API_URL = "https://api.thecatapi.com/v1/images/search";
    const [imagem, setImagem] = useState("https://static.vecteezy.com/ti/vetor-gratis/p1/13096571-dedo-apontando-para-cima-icone-de-contorno-gratis-vetor.jpg");

    async function listar() {

    try {
        let response = await fetch(API_URL, {
            method: "get",
            headers: {
                "Content-Type": "application/json"
            }
        });

        const respostaJson = await response.json();
        respostaJson.map((item:any)=>{
            console.log(item.url)
            setImagem(item.url)
        })
      

        if (response.status !== 200) {
            return null;
        }
        
        return respostaJson;

    } catch (error) {
        console.error("Erro na requisição:", error);
        return "Erro na requisição";
    }
}
    
    return(
        <ScrollView >
            <View>
                    <Text>Olá</Text>
                    <TouchableOpacity onPress={() =>listar()}>
                        <Text>CLIQUE AQUI</Text>
                    </TouchableOpacity> 
                    <Image style={styles.imagem}
                        source={{uri:imagem}}
                    />
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    imagem:{
        width:100,
        height:100
    }
})