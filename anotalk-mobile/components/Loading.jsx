import React from "react";
import { StyleSheet, View } from "react-native";
import Typo from "./Typo";

const Loading = () => {
    return (
        <View>
            <Typo size={18} color="white" fontWeight="bold">
                Loading...
            </Typo>
        </View>
    );
};

export default Loading;

const styles = StyleSheet.create({});
