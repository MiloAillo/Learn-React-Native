import { linkTo } from "expo-router/build/global-state/routing";
import { Button, FlatList, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const items = [
    {id: 1, name: "Mischiko"},
    {id: 2, name: "Skye"},
    {id: 3, name: "Milo"},
    {id: 4, name: "Thomas"}
  ]

  return (
    <View className="items-center justify-center w-screen h-screen-safe">
      <Text className="text-2xl font-bold text-center text-primary">welcome</Text>

      <View>
        <FlatList
          className="flex gap-5"
          data={items}  
          renderItem={({item}) => 
            <TouchableOpacity>
              <Button title={item.name} onPress={() => linkTo(`/items/${item.id}`)}></Button>
            </TouchableOpacity>
          }>
        </FlatList>
      </View>

    </View>
  );
}
