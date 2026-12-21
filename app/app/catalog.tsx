import { useLocalSearchParams } from "expo-router";
import { Shop } from "../src/shop";
import { rooms } from "../src/catalog";
export default function Catalog() {
  const { room } = useLocalSearchParams();
  return <Shop room={rooms.find((x) => x === room)} />;
}
