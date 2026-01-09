import { fontFamily, colors } from "@/styles/theme";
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
    headerTitle: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fontFamily.bold,
        color: colors.gray[700]
    },
    listContainer: {
        marginTop: 20,
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10,
        marginBottom: 8,
    },
    listHeader: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        gap: 8,
        borderBottomWidth: 1,
        borderColor: colors.gray[200]
    },
    servicesContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    serviceSubtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontFamily: fontFamily.regular,
        color: colors.gray[500]
    },
    emptyList: {
        paddingVertical: 4,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
    }
})