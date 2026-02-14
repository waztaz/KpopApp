import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';


interface PostCardProps {
    id: string;
    title: string;
    excerpt: string;
    image: {
        url: string;
        hint: string;
    };
    link: any;
}

export function PostCard({ id, title, excerpt, image, link }: PostCardProps) {
    return (
        <Link href={link as any} asChild>
            <Pressable>
                {({ pressed }) => (
                    <Card className={cn("overflow-hidden bg-white mb-4 shadow-sm", pressed && "opacity-90 scale-[0.98]")}>
                        <View className="flex flex-col h-[380px]">
                            <CardHeader className="p-0">
                                <View className="relative h-48 w-full bg-muted">
                                    <Image
                                        source={{ uri: image.url }}
                                        alt={title}
                                        style={{ flex: 1, width: '100%', height: '100%' }}
                                        contentFit="cover"
                                        transition={200}
                                    />
                                </View>
                            </CardHeader>
                            <CardContent className="p-4 flex flex-col flex-grow">
                                <CardTitle className="font-headline text-lg mb-2" numberOfLines={2}>
                                    {title}
                                </CardTitle>
                                <Text className="text-muted-foreground text-sm flex-grow font-body" numberOfLines={3}>
                                    {excerpt}
                                </Text>
                                <View className="flex-row items-center mt-auto pt-4">
                                    <Text className="text-primary font-semibold text-sm mr-2 font-headline">Read More</Text>
                                    <ArrowRight size={16} color="hsl(336 82% 66%)" />
                                </View>
                            </CardContent>
                        </View>
                    </Card>
                )}
            </Pressable>
        </Link>
    );
}
