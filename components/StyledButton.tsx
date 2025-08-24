import { TouchableOpacity, TouchableOpacityProps } from "react-native"
import { Text } from "react-native"
import { StyleSheet } from "react-native"
import { View } from "react-native"

type pressFunc = (...args : any[]) => void

type StyledButtonProps = {
    content?: string,
    bgColor?: string,
    color?: string,
    width?: number,
    handlePress: pressFunc
}

export const StyledButton = ({content, bgColor, color, width = 120, handlePress } : StyledButtonProps) => {

    const styles = StyleSheet.create({
        button: {
            justifyContent: 'center',
            alignContent: 'center',
            backgroundColor: bgColor,
            width: width,
            borderRadius: 25,
            height: 45
        },
        buttonText: {
            color: color,
            textAlign: 'center',
            fontSize: 20,
            fontWeight: 500
        }
    })


    return(
        <TouchableOpacity style = {styles.button} onPress={handlePress}>
            <Text style={styles.buttonText}>{content}</Text>
        </TouchableOpacity>
    )
}

