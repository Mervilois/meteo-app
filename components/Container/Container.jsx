import { ImageBackground, View } from "react-native";
import { styles } from "./Container.style";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import bg from "../../assets/bg.jpeg";

export function Container({children}) {
    return <ImageBackground
        source={bg}
        style={styles.img_background}
        imageStyle={styles.img}
    >
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                {children}
            </SafeAreaView>
        </SafeAreaProvider>
    </ImageBackground>
}