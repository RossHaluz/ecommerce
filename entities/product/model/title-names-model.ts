// Letters and digits only: managers write the same model as «WK2 (2010–2022)», «wk2 2010-2022» or «WK2(2010—2022)».
const bare = (text: string) => text.toLowerCase().replace(/[^0-9a-zа-яіїєґ]/g, "");

/** True when the manager already put the model into the part's name, so adding «для <модель>» would repeat it. */
export const titleNamesModel = (title: string, modelName: string) => {
  const model = bare(modelName);
  return model.length > 0 && bare(title).includes(model);
};
