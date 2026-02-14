import { cn } from '@/lib/utils';
import { forwardRef } from 'react';
import { Text, View, ViewProps } from 'react-native';

const Card = forwardRef<View, ViewProps>(({ className, ...props }, ref) => (
    <View
        ref={ref}
        className={cn("rounded-xl border border-border bg-card shadow-sm", className)}
        {...props}
    />
));
Card.displayName = "Card";

const CardHeader = forwardRef<View, ViewProps>(({ className, ...props }, ref) => (
    <View
        ref={ref}
        className={cn("flex flex-col space-y-1.5 p-6", className)}
        {...props}
    />
));
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<Text, React.ComponentProps<typeof Text>>(({ className, ...props }, ref) => (
    <Text
        ref={ref}
        className={cn("font-headline font-semibold leading-none tracking-tight", className)}
        {...props}
    />
));
CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<Text, React.ComponentProps<typeof Text>>(({ className, ...props }, ref) => (
    <Text
        ref={ref}
        className={cn("text-sm text-muted-foreground", className)}
        {...props}
    />
));
CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<View, ViewProps>(({ className, ...props }, ref) => (
    <View ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = forwardRef<View, ViewProps>(({ className, ...props }, ref) => (
    <View
        ref={ref}
        className={cn("flex flex-row items-center p-6 pt-0", className)}
        {...props}
    />
));
CardFooter.displayName = "CardFooter";

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };

