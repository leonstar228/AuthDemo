import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F6F8FC',
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    form: {
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E5EAF2',
        borderRadius: 20,
        borderWidth: 1,
        maxWidth: 460,
        padding: 24,
        width: '100%',
    },
    eyebrow: {
        color: '#356AE6',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1.2,
        marginBottom: 8,
    },
    title: {
        color: '#172033',
        fontSize: 28,
        fontWeight: '700',
    },
    subtitle: {
        color: '#65718A',
        fontSize: 15,
        marginTop: 8,
    },
    fields: {
        gap: 16,
        marginTop: 28,
    },
    field: {
        gap: 8,
    },
    label: {
        color: '#28344A',
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D9E0EB',
        borderRadius: 10,
        borderWidth: 1,
        color: '#172033',
        fontSize: 16,
        minHeight: 50,
        paddingHorizontal: 14,
    },
    error: {
        color: '#B42318',
        fontSize: 14,
        marginTop: 16,
    },
    submitButton: {
        alignItems: 'center',
        backgroundColor: '#356AE6',
        borderRadius: 10,
        justifyContent: 'center',
        marginTop: 24,
        minHeight: 52,
    },
    submitButtonPressed: {
        opacity: 0.85,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    registerPrompt: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 4,
        justifyContent: 'center',
        marginTop: 20,
    },
    promptText: {
        color: '#65718A',
        fontSize: 14,
    },
    registerLink: {
        color: '#356AE6',
        fontSize: 14,
        fontWeight: '600',
    },
});
