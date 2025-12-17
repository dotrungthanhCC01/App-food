import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface Props {
    selected: number;
    onChange: (id: number) => void;
}

const tabs = [
    { id: 0, label: "Hoàn tất\nđặt hàng", icon: "newspaper-outline" },
    { id: 1, label: "Chuẩn bị\nđơn hàng", icon: "time-outline" },
    { id: 2, label: "Đang\ngiao hàng", icon: "bicycle" },
    { id: 3, label: "Giao hàng\nthành công", icon: "checkmark-done-circle" },
    { id: 4, label: "Đơn\nđã hủy", icon: "close-circle-outline" },
];

const TAB_SIZE = 78;

const TabBar: React.FC<Props> = ({ selected, onChange }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lịch sử đơn hàng</Text>

            <FlatList
                data={tabs}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.flatListContent}
                renderItem={({ item }) => (
                    <View style={styles.tabWrapper}>
                        <TouchableOpacity
                            style={[
                                styles.tab,
                                selected === item.id && styles.activeTab
                            ]}
                            onPress={() => onChange(item.id)}
                        >
                            <Ionicons
                                name={item.icon}
                                size={32}
                                color={selected === item.id ? "#fff" : "#E71A37"}
                            />
                        </TouchableOpacity>
                        <Text
                            style={[
                                styles.label,
                                selected === item.id && styles.activeLabel
                            ]}
                        >
                            {item.label}
                        </Text>
                    </View>
                )}
            />

            <View style={styles.divider} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "800",
        textAlign: "center",
        marginBottom: 15,
        color: "#E71A37",
        letterSpacing: 0.5,
    },
    flatListContent: {
        paddingHorizontal: 12,
        alignItems: "center",
    },
    tabWrapper: {
        alignItems: "center",
        marginRight: 18,
        width: TAB_SIZE + 10,
    },
    tab: {
        width: TAB_SIZE,
        height: TAB_SIZE,
        borderRadius: 20,
        backgroundColor: "#FFE7EA",
        justifyContent: "center",
        alignItems: "center",

        // Shadow (iOS + Android)
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
        elevation: 4,
    },
    activeTab: {
        backgroundColor: "#E71A37",
    },
    label: {
        color: "#333",
        fontSize: 13,
        textAlign: "center",
        marginTop: 8,
        fontWeight: "500",
        lineHeight: 16,
    },
    activeLabel: {
        color: "#E71A37",
        fontWeight: "700",
    },
    divider: {
        height: 1,
        backgroundColor: "#e0e0e0",
        marginTop: 15,
        width: "100%",
    },
});

export default TabBar;
