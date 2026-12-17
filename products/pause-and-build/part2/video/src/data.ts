// Every program output shown on screen in Part 2, copied from the runs in ../../check (tools/verify.mjs asserts
// each string against fresh runs). Trees: integers 50, 30, 70, 20, 40, 60, 80 (and 30 again) for the int tree;
// 50, 30, 70, 20, 40 for the union and void * trees; strings pear, apple, plum, fig, apple; four invented people.
export const OUT = {
  asc: 'ascending:  20 30 40 50 60 70 80',
  desc: 'descending: 80 70 60 50 40 30 20',
  mem1: 'member 40: 1, member 45: 0',
  memEmpty: 'member in empty tree: 0',
  oldT: 'after insert 45, old: 20 30 40 50 60 70 80',
  newT: 'after insert 45, new: 20 30 40 45 50 60 70 80',
  shared: 'shared right subtree: yes; root copied: yes',
  again: 'insert 40 again returns original tree: yes',
  allocs: 'insert 45 into 7-node tree: 4 allocations (path 50,30,40 copied + new 45); old tree 7 nodes, new 8',
  present: 'insert 40 (present): 0 allocations, same pointer',
  destr: 'destructive insert 45: the tree we kept had 7 nodes, now has 8',
  uInts: 'ints:    20 30 40 50 70  member 40: 1',
  uStrs: 'strings: apple fig pear plum  member fig: 1, kiwi: 0',
  sizes: 'sizeof(int)=4 sizeof(char*)=8 sizeof(StrorIntType)=8',
  gInts: 'ints:    20 30 40 50 70  member 40: 1, 45: 0',
  gStrs: 'strings: apple fig pear plum  member fig: 1',
  gPpl: 'people:  Ben Abara; Ines Hale; Rosa Moreno; Tom Quist;  member Hale: 1',
  n99: 'after nums[1]=99 behind the tree\'s back: 20 99 40 50 70  member 99: 0',
  buf: 'after the caller overwrites its buffer: member fig=0, member zzz=0',
  nodes: 'sizeof(Node)=24 sizeof(UNode)=24 sizeof(GNode)=24',
  afn: 'afunction(3,5,&lss)=1 afunction(5,3,&lss)=0',
};
// compiler probes: [file, expected error count]
export const PROBES: [string, number][] = [['part2-probe-int.c', 2], ['part2-probe-union.c', 0], ['part2-probe-void.c', 0]];
