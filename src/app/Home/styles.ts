import { colors } from "@/styles/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.gray.white,
        gap: 24
    },
    containerLoading: {
        flex: 1,
        backgroundColor: colors.gray.white,
        alignItems: 'center',
        justifyContent: 'center'
    },
    searchContainer: {
        paddingHorizontal: 16,
        height: 48,
        borderWidth: 1,
        borderColor: colors.gray[300],
        gap: 8,
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.gray[100],
        borderRadius: 30,
    },
    filter: {
        height: 48,
        width: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: colors.gray[300],
        backgroundColor: colors.gray[100]
    },
    containerItem: {
        padding: 16,
        gap: 12,
        flexDirection: 'row',
        backgroundColor: colors.gray[100],
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.gray[200],
    },
    valueContainer: {
        flexDirection: 'row',
        gap: 6,
        alignSelf: 'flex-end',
        alignItems: 'baseline'
    },
    status: {
        position: 'absolute',
        right: 8,
        top: 8,
    }
})