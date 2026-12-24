import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  Balanced, DepthOfTea, FindSeven, FindSix, FindTen, Height, InOrder, InOrderSet, Leaves, LevelOrder, LikeAList,
  OpeningProps, Parent, PostOrder, PreOrder, Root, ThreeChildren,
} from './pictures'

// The engine can't run arrays and functions, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// A sketch or steps in words, not C#.
const sketch = (code: string) => ({ language: 'text', code }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Samo reads a long list line by line, until somebody asks a question that removes half of it.
const opening: Scene = {
  cast: { left: 'samo', behind: 'lale', right: 'kamran' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 1.8, speaker: 'kamran', moods: { kamran: 'happy', samo: 'calm', lale: 'calm' },
      text: { az: 'menyuda tort varmı?', en: 'is there any cake on the menu?' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'smug', kamran: 'calm', lale: 'calm' },
      text: { az: 'baxıram: birinci sətir, ikinci sətir...', en: 'let me see: line one, line two...' },
    },
    { seconds: 1.4, moods: { samo: 'sleepy', kamran: 'asleep', lale: 'shocked' } },
    {
      seconds: 2.2, speaker: 'lale', moods: { lale: 'smug', samo: 'shocked', kamran: 'sleepy' },
      text: { az: 'əvvəl soruş: içməli, yoxsa şirniyyat?', en: 'ask first: a drink or a sweet?' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'happy', kamran: 'loving', lale: 'happy' },
      text: { az: 'bir sual, içməlilər getdi. tort var!', en: 'one question, no more drinks. cake it is!' },
    },
  ],
}

const menu = 'menu\n  drinks\n    tea\n    milk\n  sweets\n    cake'

const words: Part = {
  title: { az: 'ağacın sözləri: root, child, leaf', en: 'the words of a tree: root, child, leaf' },
  paragraphs: [
    {
      az: 'tree (ağac) node-lardan qurulur. linked list-dən fərqi budur ki, bir node-dan bir neçə ox çıxa bilər. kompüterdə ağac başıaşağı çəkilir: kökü (root) yuxarıdadır.',
      en: 'a tree is built from nodes. unlike in a linked list, several links can go out of one node. on a computer a tree is drawn upside down: its root is at the top.',
    },
    {
      az: 'yuxarıdakı node altındakının parent-i, altdakı isə onun child-ıdır. root-dan başqa hər node-un məhz bir parent-i var. ona görə n node-lu ağacda n - 1 ox olur. sxemdə hər sətrin parent-i ondan yuxarıda, bir pillə solda başlayan ən yaxın sətirdir.',
      en: 'the node above is the parent of the one below, and the one below is its child. every node except the root has exactly one parent, so a tree with n nodes has n - 1 links. in the sketch, the parent of a line is the nearest line above it that starts one step further left.',
    },
    {
      az: 'root (kök) parent-i olmayan node-dur, leaf (yarpaq) isə child-ı olmayan node. bir node altındakıların hamısı ilə birlikdə subtree adlanır.',
      en: 'the root is the node without a parent, and a leaf is a node without children. a node together with everything below it is called a subtree.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hansı node-u göstərsin?', en: 'which node should lalə point at?' },
  choices: [
    {
      label: same('`menu`'),
      mood: 'happy',
      says: { az: 'hər yol buradan başlayır!', en: 'every way starts here!' },
      example: sketch(menu),
      meaning: {
        az: '`menu` root-dur: parent-i olmayan yeganə node. ağaca həmişə buradan giririk, linked list-dəki `head` kimi.',
        en: '`menu` is the root: the only node without a parent. this is where we always enter a tree, like the `head` of a linked list.',
      },
      Picture: Root,
    },
    {
      label: same('`drinks`'),
      mood: 'calm',
      says: { az: 'həm uşaqdır, həm ana. mümkündür!', en: 'a child and a parent. that works!' },
      example: sketch(menu),
      meaning: {
        az: '`drinks` `menu`-nun child-ı, `tea` ilə `milk`-in isə parent-idir. özü altındakılarla birlikdə də ağacdır, buna subtree deyilir.',
        en: '`drinks` is a child of `menu`, and the parent of `tea` and `milk`. together with everything below it, it is a tree as well: a subtree.',
      },
      Picture: Parent,
    },
    {
      label: same('`tea`'),
      mood: 'smug',
      says: { az: 'budağın ucuna çatdıq. altı yoxdur.', en: 'the end of the branch. nothing below.' },
      example: sketch(menu),
      meaning: {
        az: '`tea` leaf-dir, yəni yarpaq: child-ı yoxdur. burada üç leaf var: `tea`, `milk`, `cake`.',
        en: '`tea` is a leaf: it has no children. there are three leaves here: `tea`, `milk` and `cake`.',
      },
      Picture: Leaves,
    },
  ],
}

const measuring: Part = {
  title: { az: 'depth, height və binary tree', en: 'depth, height and binary trees' },
  paragraphs: [
    {
      az: 'node-un depth-i (dərinlik) root-dan ona qədər olan oxların sayıdır. ağacın height-i (hündürlük) root-dan ən uzaq leaf-ə qədər olan oxların sayıdır. bəzi kitablar oxları yox, node-ları sayır, onda cavab 1 çox çıxır: imtahanda tərifə bax.',
      en: 'the depth of a node is the number of links from the root to it. the height of a tree is the number of links from the root to the leaf that is farthest away. some books count the nodes and not the links, and then the answer is 1 more: check the definition in your exam.',
    },
    {
      az: 'hər node-un ən çoxu iki child-ı varsa, bu, binary tree-dir. onlara left və right deyilir.',
      en: 'when every node has at most two children, it is a binary tree. the two are called left and right.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz nəyi ölçsün?', en: 'what should nərgiz measure?' },
  choices: [
    {
      label: { az: '`tea`-nin depth-i', en: 'the depth of `tea`' },
      mood: 'calm',
      says: { az: 'menyu, içməlilər, çay: iki pillə.', en: 'menu, drinks, tea: two steps down.' },
      example: sketch(menu),
      meaning: {
        az: '`menu`-dən `drinks`-ə bir ox, oradan `tea`-yə bir ox: depth 2-dir. root-un öz depth-i 0-dır.',
        en: 'one link from `menu` to `drinks` and one from there to `tea`: the depth is 2. the root itself has depth 0.',
      },
      Picture: DepthOfTea,
    },
    {
      label: { az: 'ağacın height-i', en: 'the height of the tree' },
      mood: 'happy',
      says: { az: 'ən aşağıya qədər iki pillə. balacadır!', en: 'two steps to the bottom. a small one!' },
      example: sketch(menu),
      meaning: {
        az: 'bütün leaf-lərin depth-i 2-dir, deməli height də 2-dir. height vacibdir: axtaranda root-dan aşağı ən çox bu qədər enirik.',
        en: 'all the leaves have depth 2, so the height is 2 as well. the height matters: when we search, this is how far down we go at most.',
      },
      Picture: Height,
    },
    {
      label: { az: '`juice` əlavə et', en: 'add `juice`' },
      mood: 'shocked',
      says: { az: 'üçüncü içməli? iki əlim var!', en: 'a third drink? i have two hands!' },
      example: sketch('menu\n  drinks\n    tea\n    milk\n    juice\n  sweets\n    cake'),
      meaning: {
        az: '`drinks`-in indi üç child-ı var. bu, yenə ağacdır, amma daha binary tree deyil. height dəyişmədi: 2.',
        en: '`drinks` has three children now. it is still a tree, but not a binary tree anymore. the height is still 2.',
      },
      Picture: ThreeChildren,
    },
  ],
}

const searching: Part = {
  title: { az: 'binary search tree: solda kiçik, sağda böyük', en: 'binary search tree: smaller left, bigger right' },
  paragraphs: [
    {
      az: 'binary search tree (BST) qaydası olan binary tree-dir: node-un sol subtree-sindəki bütün dəyərlər ondan kiçik, sağ subtree-sindəkilər ondan böyükdür. qayda hər node üçün keçərlidir.',
      en: 'a binary search tree (BST) is a binary tree with a rule: all the values in the left subtree of a node are smaller than it, and all the values in the right subtree are bigger. the rule holds for every node.',
    },
    {
      az: 'axtaranda hər node-da bir sual verirsən: kiçikdir, yoxsa böyük? cavaba görə bir tərəfə gedirsən, o biri tərəfə heç baxmırsan. yeni dəyər də belə əlavə olunur: yol harada bitirsə, ora qoyulur.',
      en: 'when you search, you ask one question at every node: smaller or bigger? you go to that side and never look at the other. a new value is added the same way: it goes where the way ends.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hansı ədədi axtarsın?', en: 'which number should kamran look for?' },
  choices: [
    {
      label: same('6'),
      mood: 'smug',
      says: { az: 'kiçik, böyük, tutuldun!', en: 'smaller, bigger, got you!' },
      example: sketch('6 < 8: go left\n6 > 3: go right\n6 found'),
      meaning: {
        az: 'üç node-a baxdıq: 8, 3, 6. 10-a baxmadıq, çünki 8-dən böyüklərin hamısı sağdadır.',
        en: 'we looked at three nodes: 8, 3 and 6. we did not look at the 10, because everything bigger than 8 is on the right.',
      },
      Picture: FindSix,
    },
    {
      label: same('10'),
      mood: 'happy',
      says: { az: 'bir sual, bir addım. iş bağlandı!', en: 'one question, one step. case closed!' },
      example: sketch('10 > 8: go right\n10 found'),
      meaning: {
        az: 'bir dəfə sağa getmək bəs etdi. 8-in sol tərəfi bütövlükdə kənarda qaldı.',
        en: 'going right once was enough. the whole left side of the 8 was left out.',
      },
      Picture: FindTen,
    },
    {
      label: same('7'),
      mood: 'crying',
      says: { az: 'iz itdi... burada olmalı idi!', en: 'the trail is cold... it should be here!' },
      example: sketch('7 < 8: go left\n7 > 3: go right\n7 > 6: go right\nnothing there: not found'),
      meaning: {
        az: '6-nın sağında heç nə yoxdur, deməli ağacda 7 yoxdur. 7-ni əlavə etmək istəsən, yeri məhz oradır: 6-nın right child-ı.',
        en: 'there is nothing to the right of the 6, so the tree has no 7. if you want to add a 7, its place is right there: the right child of the 6.',
      },
      Picture: FindSeven,
    },
  ],
}

// The tree of part 3 in three arrays, and a function that visits it.
const walk = (body: string, prints: string) =>
  ran(`int[] value = { 8, 3, 10, 1, 6 };\nint[] left = { 1, 3, -1, -1, -1 };\nint[] right = { 2, 4, -1, -1, -1 };\nWalk(0);\n\nvoid Walk(int i)\n{\n    if (i == -1) return;\n${body}\n}`, prints)

const print = '    Console.WriteLine(value[i]);'
const goLeft = '    Walk(left[i]);'
const goRight = '    Walk(right[i]);'

const walking: Part = {
  title: { az: 'ağacı gəzmək', en: 'walking through a tree' },
  paragraphs: [
    {
      az: 'ağacı üç array ilə yazaq: `value[i]` node-un dəyəri, `left[i]` və `right[i]` child-larının nömrələridir. `-1` “child yoxdur” deməkdir. 0 nömrəli node root-dur.',
      en: 'let us write the tree as three arrays: `value[i]` is the value of a node, and `left[i]` and `right[i]` are the numbers of its children. `-1` means “no child”. node number 0 is the root.',
    },
    {
      az: '`void Walk(int i)` `i` nömrəli node-u gəzən funksiyadır, `void` cavab qaytarmadığını bildirir. o, child-lar üçün özü özünü çağırır, buna recursion deyilir. `if (i == -1) return;` dayanma şərtidir (base case): node yoxdursa, geri qayıt. `Console.WriteLine(...)` dəyəri ekrana çıxarır.',
      en: '`void Walk(int i)` is a function that walks through node number `i`, and `void` says that it returns no answer. for the children it calls itself, and this is called recursion. `if (i == -1) return;` makes it stop, and this is called the base case: if there is no node, go back. `Console.WriteLine(...)` prints the value.',
    },
    {
      az: 'bütün fərq dəyərin nə vaxt çap olunmasındadır: child-lardan əvvəl (pre-order), sol ilə sağın arasında (in-order), yoxsa child-lardan sonra (post-order). dördüncü yol level-order-dir: yuxarıdan aşağı, mərtəbə-mərtəbə.',
      en: 'the only difference is when the value is printed: before the children (pre-order), between left and right (in-order), or after the children (post-order). a fourth way is level-order: from top to bottom, floor by floor.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud ağacda hansı sıra ilə hoppansın?', en: 'in which order should noxud hop through the tree?' },
  choices: [
    {
      label: same('pre-order'),
      mood: 'happy',
      says: { az: 'əvvəl özüm, sonra budaqlar!', en: 'me first, then the branches!' },
      example: walk([print, goLeft, goRight].join('\n'), '8\n3\n1\n6\n10'),
      meaning: {
        az: 'özü, sol, sağ. root həmişə birinci çıxır. 3-ün subtree-si tam bitməmiş 10-a keçilmir.',
        en: 'itself, left, right. the root always comes first. the 10 has to wait until the whole subtree of the 3 is done.',
      },
      Picture: PreOrder,
    },
    {
      label: same('in-order'),
      mood: 'loving',
      says: { az: 'bax, düzüldülər! özüm də gözləmirdim!', en: 'look, all in order! what a surprise!' },
      example: walk([goLeft, print, goRight].join('\n'), '1\n3\n6\n8\n10'),
      meaning: {
        az: 'sol, özü, sağ. BST-də in-order dəyərləri həmişə kiçikdən böyüyə verir, çünki solda kiçiklər, sağda böyüklər durur.',
        en: 'left, itself, right. in a BST, in-order always gives the values from small to big, because the smaller ones are on the left and the bigger ones on the right.',
      },
      Picture: InOrder,
    },
    {
      label: same('post-order'),
      mood: 'calm',
      says: { az: 'əvvəl uşaqlar, axırda mən.', en: 'children first, me last.' },
      example: walk([goLeft, goRight, print].join('\n'), '1\n6\n3\n10\n8'),
      meaning: {
        az: 'sol, sağ, özü. root axırıncıdır. ağacı silmək üçün uyğundur: parent-dən əvvəl onun child-ları silinməlidir.',
        en: 'left, right, itself. the root comes last. it suits deleting a tree: the children have to go before their parent.',
      },
      Picture: PostOrder,
    },
    {
      label: same('level-order'),
      mood: 'smug',
      says: { az: 'mərtəbə-mərtəbə enirəm. növbə ilə!', en: 'floor by floor, one after another!' },
      example: sketch('queue: 8\n8 out, 3 and 10 in\n3 out, 1 and 6 in\n10 out\n1 out\n6 out'),
      meaning: {
        az: 'burada recursion yox, queue işləyir: node növbədən çıxanda child-ları növbənin axırına keçir. çıxış sırası: 8, 3, 10, 1, 6.',
        en: 'no recursion here, but a queue: when a node leaves the line, its children join at the back. they leave in this order: 8, 3, 10, 1, 6.',
      },
      Picture: LevelOrder,
    },
  ],
}

const balance: Part = {
  title: { az: 'balans: ağac niyə sürətlidir', en: 'balance: why trees are fast' },
  paragraphs: [
    {
      az: 'budaqlar təxminən eyni uzunluqdadırsa, ağac balanslıdır. onda hər sual qalan dəyərlərin təxminən yarısını kənara atır: 1000 dəyərdə təxminən 10, bir milyonda təxminən 20 node-a baxmaq bəs edir. bu, O(log n) kimi yazılır.',
      en: 'a tree is balanced when its branches are about equally long. then every question throws away about half of the values that are left: about 10 looks are enough for 1000 values, and about 20 for a million. this is written O(log n).',
    },
    {
      az: 'C#-da hazır `SortedSet` var, onun içində özü balanslaşan BST işləyir. `new SortedSet<int>()` tam ədədlər üçün boş çoxluq (set) yaradır, `var` yazanda C# tipi özü başa düşür, `Add` əlavə edir, `Count` sayını deyir, `foreach` dəyərləri kiçikdən böyüyə bir-bir verir. hər dəyəri yalnız bir dəfə saxlayır. `LinkedList` isə təkrarları da saxlayır, `AddLast` onun axırına əlavə edir.',
      en: 'C# has a ready `SortedSet`, and inside it is a BST that balances itself. `new SortedSet<int>()` makes an empty set for whole numbers, and with `var` C# finds out the type by itself. `Add` adds to it, `Count` says how many there are, and `foreach` gives you the values one by one from small to big. it keeps every value only once. a `LinkedList` keeps repeated values too, and its `AddLast` adds at the end.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri 1-dən 7-yə qədər ədədləri ağaca necə atsın?', en: 'how should xəzri throw the numbers 1 to 7 into a tree?' },
  choices: [
    {
      label: { az: 'ortadakı birinci', en: 'the middle one first' },
      mood: 'calm',
      says: { az: 'sağa da, sola da eyni qədər əsdim.', en: 'i blew the same to both sides.' },
      example: sketch('add 4, 2, 6, 1, 3, 5, 7\n\nfind 7: 4, 6, 7\n3 nodes'),
      meaning: {
        az: '7 dəyərdən birini tapmaq üçün ən çox 3 node-a baxırıq. ağac balanslıdır: O(log n).',
        en: 'to find one of 7 values we look at 3 nodes at most. the tree is balanced: O(log n).',
      },
      Picture: Balanced,
    },
    {
      label: { az: 'sıra ilə', en: 'in order' },
      mood: 'shocked',
      says: { az: 'hamısı sağa uçdu! bu, ağacdır?', en: 'they all flew right! is this a tree?' },
      example: sketch('add 1, 2, 3, 4, 5, 6, 7\n\nfind 7: 1, 2, 3, 4, 5, 6, 7\n7 nodes'),
      meaning: {
        az: 'hər yeni dəyər əvvəlkindən böyükdür və onun sağına düşür. ağac linked list-ə çevrildi, axtarış O(n) oldu. BST öz-özünə balanslaşmır.',
        en: 'every new value is bigger than the last one and goes to its right. the tree turned into a linked list, and a search is O(n). a BST does not balance itself.',
      },
      Picture: LikeAList,
    },
    {
      label: same('`SortedSet`'),
      mood: 'smug',
      says: { az: 'qarışıq atdım, düzülü çıxdı!', en: 'thrown in mixed, came out in order!' },
      example: ran('var tree = new SortedSet<int>();\ntree.Add(5);\ntree.Add(1);\ntree.Add(3);\nforeach (int item in tree)\n{\n    Console.WriteLine(item);\n}', '1\n3\n5'),
      meaning: {
        az: 'əlavə etmə sırası 5, 1, 3 idi, çıxış isə düzülüdür: in-order gəzişdə gördüyün nəticə.',
        en: 'they were added as 5, 1, 3 and came out in order: the same result you saw with the in-order walk.',
      },
      Picture: InOrderSet,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'right-first', idea: 'walk',
    example: ran('int[] value = { 5, 2, 9 };\nint[] left = { 1, -1, -1 };\nint[] right = { 2, -1, -1 };\nWalk(0);\n\nvoid Walk(int i)\n{\n    if (i == -1) return;\n    Walk(right[i]);\n    Console.WriteLine(value[i]);\n    Walk(left[i]);\n}', '9\n5\n2'),
    explanation: {
      az: 'bu dəfə əvvəl sağa gedirik: 9, sonra özü: 5, sonra sol: 2. in-order-in tərsidir, ona görə böyükdən kiçiyə çıxır.',
      en: 'this one goes right first: 9, then itself: 5, then left: 2. it is in-order the other way round, so it goes from big to small.',
    },
  },
  {
    kind: 'output', id: 'set-order', idea: 'balance',
    example: ran('var tree = new SortedSet<int>();\ntree.Add(4);\ntree.Add(9);\ntree.Add(2);\ntree.Add(4);\nforeach (int item in tree)\n{\n    Console.WriteLine(item);\n}', '2\n4\n9'),
    explanation: {
      az: '`SortedSet` kiçikdən böyüyə verir və hər dəyəri bir dəfə saxlayır, ona görə ikinci 4 əlavə olunmadı.',
      en: 'a `SortedSet` goes from small to big and keeps every value once, so the second 4 was not added.',
    },
  },
  {
    kind: 'choice', id: 'count-leaves', idea: 'words',
    question: { az: 'bu ağacda neçə leaf var?', en: 'how many leaves does this tree have?' },
    example: sketch('home\n  photos\n    cat\n    dog\n    sea\n  music\n  notes\n    monday'),
    options: [same('5'), same('4'), same('8'), same('3')],
    explanation: {
      az: '`cat`, `dog`, `sea`, `monday` və `music`. `music` yuxarıda olsa da, child-ı yoxdur, deməli o da leaf-dir.',
      en: '`cat`, `dog`, `sea`, `monday` and `music`. `music` is higher up, but it has no children, so it is a leaf too.',
    },
  },
  {
    kind: 'choice', id: 'search-way', idea: 'bst',
    question: {
      az: 'BST-nin root-u 20-dir, child-ları 10 və 30. 10-un child-ları 5 və 15, 30-unkular 25 və 40. 25-i axtaranda hansı node-lara baxırıq?',
      en: 'the root of a BST is 20, with the children 10 and 30. the children of 10 are 5 and 15, and those of 30 are 25 and 40. which nodes do we look at when we search for 25?',
    },
    options: [same('20, 30, 25'), same('20, 10, 30, 25'), same('20, 10, 15, 25'), same('20, 30, 40, 25')],
    explanation: {
      az: '25 ədədi 20-dən böyükdür: sağa. 30-dan kiçikdir: sola. orada 25 var. sol tərəfə, yəni 10-a heç baxmırıq.',
      en: '25 is bigger than 20: go right. it is smaller than 30: go left. there is the 25. we never look at the left side with the 10.',
    },
  },
  {
    kind: 'choice', id: 'which-walk', idea: 'walk',
    question: {
      az: 'ağacın root-u 5, left child-ı 2, right child-ı 9-dur. gəziş 2, 9, 5 verdi. hansı gəzişdir?',
      en: 'the root of a tree is 5, its left child is 2 and its right child is 9. a walk gave 2, 9, 5. which walk was it?',
    },
    options: [same('post-order'), same('pre-order'), same('in-order'), same('level-order')],
    explanation: {
      az: 'root axırda çıxıb: child-lar əvvəl, özü sonra. in-order 2, 5, 9 verərdi, o biri ikisi isə 5, 2, 9.',
      en: 'the root came last: the children first, then itself. in-order would give 2, 5, 9, and the other two 5, 2, 9.',
    },
  },
  {
    kind: 'choice', id: 'sorted-hundred', idea: 'balance',
    question: {
      az: 'boş BST-yə 1-dən 100-ə qədər ədədləri sıra ilə əlavə etdik. 100-ü tapmaq üçün neçə node-a baxırıq?',
      en: 'we added the numbers 1 to 100 in order to an empty BST. how many nodes do we look at to find 100?',
    },
    options: [
      { az: '100, çünki ağac siyahıya çevrilib', en: '100, because the tree became a list' },
      { az: '7, çünki hər addımda yarısı gedir', en: '7, because every step drops half' },
      { az: '1, çünki ən böyük ədəd root-dadır', en: '1, because the biggest is at the root' },
      { az: '50, çünki axtarış ortadan başlayır', en: '50, because it starts in the middle' },
    ],
    explanation: {
      az: 'hər ədəd əvvəlkinin sağına düşdü, budaq yoxdur. balanslı ağacda 7 bəs edərdi.',
      en: 'every number went to the right of the last one, so there are no branches. in a balanced tree 7 would be enough.',
    },
  },
  {
    kind: 'choice', id: 'links-of-twelve', idea: 'words',
    question: { az: 'ağacda 12 node var. onları neçə ox birləşdirir?', en: 'a tree has 12 nodes. how many links connect them?' },
    options: [same('11'), same('12'), same('24'), same('6')],
    explanation: {
      az: 'root-dan başqa hər node-a parent-indən bir ox gəlir: 12 - 1.',
      en: 'every node except the root has one link from its parent: 12 - 1.',
    },
  },
  {
    kind: 'choice', id: 'new-value', idea: 'bst',
    question: {
      az: 'BST-də üç dəyər var: root 50, left child 30, right child 70. 60 hara əlavə olunur?',
      en: 'a BST has three values: the root 50, its left child 30 and its right child 70. where does 60 go?',
    },
    options: [
      { az: '70-in left child-ı olur', en: 'it becomes the left child of 70' },
      { az: '70-in right child-ı olur', en: 'it becomes the right child of 70' },
      { az: '30-un right child-ı olur', en: 'it becomes the right child of 30' },
      { az: '50-nin üçüncü child-ı olur', en: 'it becomes the third child of 50' },
    ],
    explanation: {
      az: '60 ədədi 50-dən böyükdür: sağa. 70-dən kiçikdir: sola. orada yer boşdur.',
      en: '60 is bigger than 50: right. it is smaller than 70: left. that place is free.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-root-leaf', idea: 'words',
    question: { az: 'root və leaf nədir?', en: 'what are the root and a leaf?' },
    options: [
      { az: 'root-un parent-i yoxdur, leaf-in child-ı yoxdur', en: 'the root has no parent, a leaf has no children' },
      { az: 'root-un child-ı yoxdur, leaf-in parent-i yoxdur', en: 'the root has no children, a leaf has no parent' },
      { az: 'root ən böyük dəyərdir, leaf isə ən kiçik dəyərdir', en: 'the root is the biggest value, a leaf the smallest' },
    ],
    explanation: { az: 'dəyərin böyüklüyünün buna dəxli yoxdur, yer vacibdir.', en: 'it is about the place, not about how big the value is.' },
  },
  {
    kind: 'choice', id: 'k-bst-rule', idea: 'bst',
    question: { az: 'binary search tree-nin qaydası nədir?', en: 'what is the rule of a binary search tree?' },
    options: [
      { az: 'hər node üçün solda yalnız kiçiklər, sağda yalnız böyüklər', en: 'for every node: only smaller values left, only bigger ones right' },
      { az: 'hər node üçün solda yalnız böyüklər, sağda yalnız kiçiklər', en: 'for every node: only bigger values left, only smaller ones right' },
      { az: 'yalnız root üçün solda kiçiklər, sağda böyüklər olmalıdır', en: 'only for the root: smaller values left and bigger ones right' },
    ],
    explanation: { az: 'qayda bütün subtree-yə aiddir, təkcə birbaşa child-lara yox.', en: 'the rule is about the whole subtree, and not only about the children.' },
  },
  {
    kind: 'choice', id: 'k-in-order', idea: 'walk',
    question: { az: 'BST-ni in-order gəzəndə nə alınır?', en: 'what do you get from an in-order walk through a BST?' },
    options: [
      { az: 'dəyərlər kiçikdən böyüyə', en: 'the values from small to big' },
      { az: 'dəyərlər əlavə olunma sırası ilə', en: 'the values as they were added' },
      { az: 'root birinci, sonra qalanları', en: 'the root first, then the rest' },
    ],
    explanation: { az: 'sol, özü, sağ: əvvəl kiçiklər, axırda böyüklər.', en: 'left, itself, right: the small ones first, the big ones last.' },
  },
  {
    kind: 'choice', id: 'k-log', idea: 'balance',
    question: { az: 'balanslı BST-də axtarış niyə O(log n)-dir?', en: 'why is a search in a balanced BST O(log n)?' },
    options: [
      { az: 'hər sual qalanların təxminən yarısını kənara atır', en: 'every question throws away about half of the rest' },
      { az: 'dəyərin nömrəsi bilinir və birbaşa ora gedilir', en: 'the number of the value is known, so it goes straight there' },
      { az: 'axtarış bütün node-lara bir dəfə baxıb dayanır', en: 'the search looks at all the nodes once and stops' },
    ],
    explanation: { az: 'dəyərlər iki dəfə artanda cəmi bir sual artır.', en: 'twice as many values cost only one more question.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'ağacda hər node-dan bir neçə yol çıxa bilər. binary search tree-də hər node bir sual verir və cavab səni düz tərəfə aparır.',
    en: 'in a tree several ways can lead on from every node. in a binary search tree every node asks one question, and the answer sends you to the right side.',
  },
  opening,
  parts: [words, measuring, searching, walking, balance],
  mistakes: [
    {
      title: { az: 'dayanma şərtini unutmaq', en: 'forgetting when to stop' },
      wrong: ran('int[] value = { 8, 3, 10 };\nint[] left = { 1, -1, -1 };\nWalk(0);\n\nvoid Walk(int i)\n{\n    Console.WriteLine(value[i]);\n    Walk(left[i]);\n}', '8\n3\nUnhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.'),
      right: ran('int[] value = { 8, 3, 10 };\nint[] left = { 1, -1, -1 };\nWalk(0);\n\nvoid Walk(int i)\n{\n    if (i == -1) return;\n    Console.WriteLine(value[i]);\n    Walk(left[i]);\n}', '8\n3'),
      why: {
        az: '3-ün left child-ı yoxdur, `Walk(-1)` çağırılır və `value[-1]` axtarılır. belə yer yoxdur. recursion-da əvvəl dayanma şərtini yaz.',
        en: 'the 3 has no left child, so `Walk(-1)` is called and looks for `value[-1]`. there is no such place. in a recursion, write the condition that stops it first.',
      },
    },
    {
      title: { az: 'BST qaydasını yalnız child-larda yoxlamaq', en: 'checking the BST rule only for the children' },
      wrong: sketch('8\n  left: 3\n    left: 1\n    right: 9\n  right: 10'),
      right: sketch('8\n  left: 3\n    left: 1\n    right: 6\n  right: 10'),
      why: {
        az: '9 ədədi 3-dən böyükdür, parent-i ilə hər şey qaydasındadır. amma o, 8-in sol subtree-sindədir, orada isə hamı 8-dən kiçik olmalıdır. 9-u axtaran sağa gedər və onu tapmaz.',
        en: '9 is bigger than 3, so with its parent all is well. but it is in the left subtree of the 8, and there everything must be smaller than 8. whoever searches for 9 goes right and never finds it.',
      },
    },
    {
      title: { az: '`SortedSet`-də təkrarları saymaq', en: 'counting repeated values in a `SortedSet`' },
      wrong: ran('var tree = new SortedSet<int>();\ntree.Add(5);\ntree.Add(5);\nConsole.WriteLine(tree.Count);', '1'),
      right: ran('var list = new LinkedList<int>();\nlist.AddLast(5);\nlist.AddLast(5);\nConsole.WriteLine(list.Count);', '2'),
      why: {
        az: '`SortedSet` eyni dəyəri ikinci dəfə saxlamır və səhv də göstərmir. təkrarlar vacibdirsə, başqa struktur götür, məsələn, əvvəlki dərslərdəki `LinkedList`.',
        en: 'a `SortedSet` does not keep the same value twice, and it shows no error either. if repeated values matter, take another structure, like the `LinkedList` from an earlier lesson.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'root: parent-i yoxdur. leaf: child-ı yoxdur. n node, n - 1 ox', en: 'root: no parent. leaf: no children. n nodes, n - 1 links' },
      { az: 'depth: root-dan node-a qədər. height: root-dan ən uzaq leaf-ə qədər', en: 'depth: from the root to a node. height: from the root to the farthest leaf' },
      { az: 'binary tree: ən çoxu iki child', en: 'binary tree: two children at most' },
      { az: 'BST: sol subtree kiçik, sağ subtree böyük', en: 'BST: the left subtree is smaller, the right subtree is bigger' },
      { az: 'pre-order: özü, sol, sağ. in-order: sol, özü, sağ. post-order: sol, sağ, özü', en: 'pre-order: itself, left, right. in-order: left, itself, right. post-order: left, right, itself' },
      { az: 'BST-də in-order kiçikdən böyüyə verir', en: 'in-order gives the values of a BST from small to big' },
      { az: 'balanslı ağacda axtarış O(log n), siyahıya çevrilmişdə O(n)', en: 'a search is O(log n) in a balanced tree, and O(n) in one that became a list' },
    ],
  },
  game: {
    kind: 'pairs',
    task: {
      az: 'xəzri ağacın yarpaqlarını tökdü, sözlər də düşdü. hər sözü öz təsvirinə qaytar.',
      en: 'xəzri shook the tree, and the words fell off. put every word back to its meaning.',
    },
    pairs: [
      [{ az: 'parent-i olmayan node', en: 'the node without a parent' }, same('root')],
      [{ az: 'child-ı olmayan node', en: 'a node without children' }, same('leaf')],
      [{ az: 'root-dan node-a qədər oxlar', en: 'the links from the root to a node' }, same('depth')],
      [{ az: 'BST-də kiçikdən böyüyə gəziş', en: 'visits a BST from small to big' }, same('in-order')],
      [{ az: 'özü özünü çağıran funksiya', en: 'a function that calls itself' }, same('recursion')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Wikipedia: Binary search tree', url: 'https://en.wikipedia.org/wiki/Binary_search_tree' },
    { title: 'Wikipedia: Tree traversal', url: 'https://en.wikipedia.org/wiki/Tree_traversal' },
    { title: 'Microsoft Learn: SortedSet<T>', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.sortedset-1' },
  ],
}
