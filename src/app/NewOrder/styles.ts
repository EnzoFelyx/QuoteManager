import { colors, fontFamily } from "@/styles/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.gray.white
    },
    containerLoading: {
        flex: 1,
        backgroundColor: colors.gray.white,
        alignItems: 'center',
        justifyContent: 'center'
    },
    headerContainer: {
        padding: 20,
        justifyContent: 'space-between',
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    goBack: {
        flexDirection: 'row',
        gap: 16
    },
    containerInfo: {
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10
    },
    headerTitle: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
    containerContent: {
        padding: 20,
        gap: 20
    },
    infoContainer: {
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10,
    },
    infoHeader: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        gap: 8,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    infoTitle: {
        fontFamily: fontFamily.regular,
        color: colors.gray[500],
        fontSize: 12,
        lineHeight: 16
    },
    input: {
        padding: 16,
        gap: 12
    },
    footer: {
        position: 'absolute',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
        width: '100%',
        padding: 20,
        paddingBottom: 30,
        borderTopWidth: 1,
        borderColor: colors.gray[200],
        backgroundColor: colors.gray.white,
        bottom: 0,
    }
})