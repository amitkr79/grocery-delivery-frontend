import { Platform } from "react-native";

export const BASE_URL=Platform.OS==='android' ? 'http://10.153.59.68:3000/api' : 'http://localhost:3000/api'
export const SOCKET_URL=Platform.OS==='android' ? 'http://10.153.59.68:3000' : 'http://localhost:3000'

export const GOOGLE_MAP_API='YOUR GOOGLE MAP API KEY'
export const BRANCH_ID="67fbccad9211cdc3f72beae7"