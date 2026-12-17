КАК РАБОТАЕТ TVA:
import { tva } from 'nativewind';

// Определяем стили с помощью TVA
const buttonStyle = tva({
    base: 'bg-primary-500',
        variants: {
            size: {
            lg: 'w-6 h-6',
            md: 'w-5 h-5',
            sm: 'w-4 h-4',
        },
    },
});

// Компонент
export default function Button({ size }) {
    return (
    <Pressable className={buttonStyle({ size })}>
        <Text className="text-white">Click me</Text>
    </Pressable>
    );
}
