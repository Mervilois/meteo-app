import {s, StyledContainer, StyledLabel, StyledValue} from "./MeteoAdvanced.style.js";
import {View, Text} from "react-native";
import { Txt } from "../Txt/Txt.jsx";

export default function MeteoAdvanced({dusk, dawn, wind}) {
    return (
        <View style={s.container}>
            <StyledContainer>
                <StyledValue>{dusk}</StyledValue>
                <StyledLabel>Aube</StyledLabel>
            </StyledContainer>
            <StyledContainer>
                <StyledValue>{dawn}</StyledValue>
                <StyledLabel>Crépuscule</StyledLabel>
            </StyledContainer>
            <StyledContainer>
                <StyledValue>{wind} km/h</StyledValue>
                <StyledLabel>Vent</StyledLabel>
            </StyledContainer>
        </View>
    )
}