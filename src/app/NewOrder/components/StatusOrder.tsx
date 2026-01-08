import { Checked } from '@/components/Checked';
import { Status, StatusVariant } from '@/components/Status';
import { colors, fontFamily } from '@/styles/theme';
import { Tag } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    value: StatusVariant;
    onChange: (value: StatusVariant) => void;
};

export default function StatusOrder({ value, onChange }: Props) {

    const [status, setStatus] = useState<StatusVariant>('draft');

    return (
        <View style={styles.container}>
            <View style={styles.infoHeader}>
                <Tag size={16} color={colors.purple.base} />
                <Text style={styles.infoTitle}>Status</Text>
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
    infoTitle: {
        fontFamily: fontFamily.regular,
        color: colors.gray[500],
        fontSize: 12,
        lineHeight: 16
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