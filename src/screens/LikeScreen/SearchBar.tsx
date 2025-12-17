// components/SearchBar.tsx
import { Search, X } from "lucide-react-native";
import React, { memo, useRef } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (text: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = memo(({ searchQuery, setSearchQuery, placeholder = "Tìm kiếm..." }) => {
  const textInputRef = useRef<TextInput>(null);

  return (
    <View
      className="flex-row items-center px-4 py-3 mx-4 mb-6 bg-white rounded-2xl"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
      }}
    >
      <Search size={20} color="#666" />
      <TextInput
        ref={textInputRef}
        placeholder={placeholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
        className="flex-1 ml-3 text-base"
        placeholderTextColor="#999"
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
      />
      {searchQuery.length > 0 && (
        <TouchableOpacity onPress={() => setSearchQuery("")}>
          <X size={20} color="#666" />
        </TouchableOpacity>
      )}
    </View>
  );
});

SearchBar.displayName = "SearchBar";

export default SearchBar;
