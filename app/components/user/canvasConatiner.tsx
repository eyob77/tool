import { useNode } from "@craftjs/core";

export const CanvasContainer = ({ children, spacing = {}, ...props }: any) => {
  const { connectors: { connect, drag } } = useNode();
  
  // Convert our spacing object into a style object
  const containerStyle = {
    marginTop: `${spacing.marginTop}px`,
    marginBottom: `${spacing.marginBottom}px`,
    marginLeft: `${spacing.marginLeft}px`,
    marginRight: `${spacing.marginRight}px`,
    paddingTop: `${spacing.paddingTop}px`,
    paddingBottom: `${spacing.paddingBottom}px`,
    paddingLeft: `${spacing.paddingLeft}px`,
    paddingRight: `${spacing.paddingRight}px`,
  };

  return (
    <div 
      ref={(dom) => connect(drag(dom as HTMLElement))}
      style={containerStyle}
      className="min-h-25 border border-dashed border-gray-300 transition-all duration-150"
      {...props}
    >
      {children}
    </div>
  );
};
CanvasContainer.craft = {
  displayName: 'Container', // This shows up in the blue label
  props: {},
  rules: {
    canDrag: () => true,
  },
};


