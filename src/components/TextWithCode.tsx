// Shows text, with everything between backticks as code.
export function TextWithCode({ text }: { text: string }) {
  // Splitting 'use `x` here' at the backticks gives 'use ', 'x', ' here'.
  // So every second piece (index 1, 3, 5...) is code.
  return (
    <>
      {text
        .split('`')
        .map((piece, index) => (index % 2 === 1 ? <code key={index}>{piece}</code> : piece))}
    </>
  )
}
