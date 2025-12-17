import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import useOrders from "../HistoryScreen/hook";
import Body from "./body";
import Header from "./header";
import TabBar from "./TabBar";

const statusMap = [
    "hoàn tất đặt hàng",
    "chuẩn bị",
    "đang giao hàng",
    "đã giao hàng",
    "đã hủy"
];

const HistoryScreen: React.FC = () => {
    const [selected, setSelected] = useState(0);

    // 👇 LẤY refetch từ hook
    const { orders, loading, refetch } = useOrders(statusMap[selected]);

    return (
        <View style={styles.container}>
            <Header />
            <TabBar selected={selected} onChange={setSelected} />

            <Body
                loading={loading}
                orders={orders}
                selected={selected}
                refetch={refetch}  // 👈 truyền xuống cho Body
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
});

export default HistoryScreen;
