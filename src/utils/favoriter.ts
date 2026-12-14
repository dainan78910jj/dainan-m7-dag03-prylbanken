// Steg 1 · En ren funktion som aldrig ändrar sin indata.
// UPPGIFT: Returnera en NY array:
//   - finns id redan i favoriter? Ta bort det (tips: filter)
//   - finns det inte? Lägg till det sist (tips: [...favoriter, id])
// Ändra aldrig favoriter direkt (inget push eller splice). Det är en regel i React.
export function toggleFavorit(favoriter: number[], id: number): number[] {
  const newArray: number[] = [];
  // check if id in favoriter
  let foundId = false;
  for (let i = 0; i < favoriter.length; i++) {
    if (favoriter[i] === id) {
      foundId = true;
    } else {
      newArray.push(favoriter[i]);
    }
  }

  if (foundId === false) {
    newArray.push(id);
  }

  return newArray;
}
