// components/DeleteConfirmationModal.tsx
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface DeleteConfirmationModalProps {
  visible: boolean;
  itemName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  visible,
  itemName,
  onCancel,
  onConfirm,
}) => {
  if (!visible) return null;

  return (
    <View className="absolute inset-0 items-center justify-center bg-black/50">
      <View className="p-6 mx-4 bg-white rounded-3xl w-80">
        <Text className="mb-2 text-lg font-bold text-center">Xóa khỏi yêu thích?</Text>
        <Text className="mb-6 text-center text-gray-600">
          Bạn có chắc muốn xóa <Text className="text-base font-bold underline">{itemName}</Text> khỏi danh sách yêu
          thích?
        </Text>
        <View className="flex-row justify-between">
          <TouchableOpacity onPress={onCancel} className="flex-1 py-3 mr-2 bg-gray-100 rounded-2xl">
            <Text className="font-semibold text-center text-gray-700">Hủy</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onConfirm} className="flex-1 py-3 ml-2 bg-red-500 rounded-2xl">
            <Text className="font-semibold text-center text-white">Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default DeleteConfirmationModal;
