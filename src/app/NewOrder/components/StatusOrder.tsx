import { Checked } from '@/components/Checked';
import { Status, StatusVariant } from '@/components/Status';
import { Text } from '@/components/Text';
import { colors } from '@/styles/theme';
import { Tag } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

type Props = {
    value: StatusVariant;
    onChange: (value: StatusVariant) => void;
};

export default function StatusOrder({ value, onChange }: Props) {

    return (
        <View style={styles.container}>
            <View style={styles.infoHeader}>
                <Tag size={16} color={colors.purple.base} />
                <Text size='sm' style={{ color: colors.gray[500] }}>Status</Text>
            </View>
            <View style={styles.statusGrid}>

                {(['draft', 'approved', 'sent', 'declined'] as StatusVariant[]).map(item => (
                    <View
                        style={styles.statusItem}
                        key={item}
                    >
                        <Checked
                            type="radio"
                            checked={value === item}
                            onPress={() => onChange(item)}
                            label={<Status variant={item} />}
                        />
                    </View>
                ))}
            </View>
        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderColor: colors.gray[200],
        borderRadius: 10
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
    statusGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 16,
        gap: 12,
    },
    statusItem: {
        width: '48%'
    }
})