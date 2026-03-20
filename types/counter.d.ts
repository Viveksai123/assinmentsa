declare module '@/components/counter' {
  const Counter: (props: {
    value: number;
    fontSize?: number;
    padding?: number;
    places?: Array<number | '.'>;
    gap?: number;
    borderRadius?: number;
    horizontalPadding?: number;
    textColor?: string;
    fontWeight?: string;
    containerStyle?: React.CSSProperties;
    counterStyle?: React.CSSProperties;
    digitStyle?: React.CSSProperties;
    gradientHeight?: number;
    gradientFrom?: string;
    gradientTo?: string;
    topGradientStyle?: React.CSSProperties;
    bottomGradientStyle?: React.CSSProperties;
  }) => JSX.Element;

  export default Counter;
}
