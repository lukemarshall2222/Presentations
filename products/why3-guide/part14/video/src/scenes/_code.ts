// The listings on screen, as in the outline (copied from the source unless the card says otherwise).
export const LM_HEAD = `use int.Int
use map.Map as Map
use mach.c.C
use mach.int.Int32
use mach.int.Int64
function ([]) (a: ptr 'a) (i: int): 'a = Map.get a.data.Array.elts (a.offset + i)
let locate_max (a: ptr int64) (n: int32): int32
  requires { 0 < n }
  requires { valid a n }
  ensures  { 0 <= result < n }
  ensures  { forall i. 0 <= i < n -> a[i] <= a[result] }`;
export const LM_SIG = LM_HEAD.split('\n').slice(6).join('\n');
export const LM_BODY = `= let ref idx = 0 in
  for j = 1 to n - 1 do
    invariant { 0 <= idx < n }
    invariant { forall i. 0 <= i < j -> a[i] <= a[idx] }
    if get_ofs a idx < get_ofs a j then idx <- j
  done;
  idx`;
export const LM_C = `#include <stdint.h>
int32_t locate_max(int64_t * a, int32_t n) {
  int32_t idx;
  int32_t j, o;
  idx = 0;
  o = n - 1;
  if (1 <= o) {
    for (j = 1; ; ++j) {
      if (a[idx] < a[j]) {
        idx = j;
      }
      if (j == o) break;`;
export const LM_C2 = `    }
  }
  return idx;
}`;
export const SV_W = `use mach.int.Int32
type r = { x : int32; y : int32 }
let swap (a : r) : r = { x = a.y ; y = a.x }`;
export const SV_C = `#include <stdint.h>
struct r {
  int32_t x;
  int32_t y;
};
struct r swap(struct r a) {
  struct r r;
  r.x = a.y;
  r.y = a.x;
  return r;
}`;
export const SP_W = `use mach.int.Int32
type r = { mutable x : int32; mutable y : int32 }
let swap (a : r) : unit =
   let tmp = a.y in a.y <- a.x; a.x <- tmp`;
export const SP_C = `#include <stdint.h>
struct r {
  int32_t x;
  int32_t y;
};
void swap(struct r * a) {
  int32_t tmp;
  tmp = a->y;
  a->y = a->x;
  a->x = tmp;
}`;
export const ALIAS_C = `int32_t f(int32_t * p, int32_t * q) {
  *p = 1;
  *q = 2;
  return *p;
}`;
export const EMP_W = `module Employee
  use mach.java.lang.Integer
  use mach.java.lang.String
  type service_id = HUMAN_RES | TECHNICAL | BUSINESS
  type t = {
    name: string;
    room: integer;
    phone : string;
    service : service_id;
  }`;
export const EMP_W2 = `  let create_employee [@java:constructor] (name : string) (room : integer) (phone : string)
                                          (service : service_id) = { … }
end`;
export const EMP_J = `/* This file has been extracted from module Employee. */
public class Employee {
  public enum ServiceId
  {
     HUMAN_RES,
     TECHNICAL,
     BUSINESS
  }
  public final String name;
  public final int room;
  public final String phone;
  public final ServiceId service;`;
export const HASH_J = `public final boolean equals(Object obj) { … }      // field by field
public final int hashCode() {
  int hashValue = 1;
  hashValue = 31 * hashValue + (this.name == null ? 0 : this.name.hashCode());
  hashValue = 31 * hashValue + this.room;
  hashValue = 31 * hashValue + (this.phone == null ? 0 : this.phone.hashCode());
  hashValue = 31 * hashValue + this.service.hashCode();
  return hashValue;
}
public Employee(String name, int room, String phone, ServiceId service) { … }`;
export const DIR_W1 = `module Directory
  use int.Int
  use mach.java.lang.String
  use mach.java.lang.Integer
  use mach.java.util.Map
  use Employee`;
export const DIR_W2 = `  type t [@extraction:preserve_single_field]= {
    employees [@java:visibility:private] : Map.map string Employee.t
  }
  let create_directory [@java:constructor] () : t = {
    employees = Map.empty()
  }`;
export const DIR_J = `public class Directory {
  private final Map<String,Employee> employees;
  public Directory() {
    this.employees = new HashMap<> ();
  }`;
export const ADD_W = `let add_employee (self : t) (name : string) (phone : string) (room : integer)
                            (service : service_id) : unit
  requires { not Map.containsKey self.employees name }
  ensures { Map.containsKey self.employees name }
  ensures { let m = Map.get self.employees name in
             m.name = name && m.phone = phone && m.room = room  && m.service = service }
=
  Map.put self.employees name (Employee.create_employee name room phone service)`;
export const ADD_J = `public void addEmployee(String name, String phone, int room,
                        Employee.ServiceId service) {
  this.employees.put (name, new Employee(name, room, phone, service));
}`;
export const EXN_W = `module EmployeeAlreadyExistsException [@java:exception:RuntimeException]
  use mach.java.lang.String
  type t [@extraction:preserve_single_field] = { msg : string }
  exception E t
  let constructor[@java:constructor](name : string) : t = {
    msg = (String.format_1 "Employee '%s' already exists" name)
  }
  let getMessage(self : t) : string = self.msg
end`;
export const EXN_J = `public class EmployeeAlreadyExistsException extends RuntimeException {
  public final String msg;
  public EmployeeAlreadyExistsException(String name) {
    this.msg = String.format("Employee '%s' already exists", name);
  }
  public String getMessage() { return this.msg; }
}`;
export const ADD2_W = `use EmployeeAlreadyExistsException
let add_employee (self : t) (name : string) (phone : string) (room : integer)
                            (service : service_id) : unit
  ensures { Map.containsKey self.employees name }
  ensures { let m = Map.get self.employees name in
             m.name = name && m.phone = phone && m.room = room  && m.service = service }
  raises { EmployeeAlreadyExistsException.E _ -> Map.containsKey (old self.employees) name }
=
  if Map.containsKey self.employees name then
    raise (EmployeeAlreadyExistsException.E (constructor name));
  Map.put self.employees name (Employee.create_employee name room phone service)`;
export const ADD2_J = `public void addEmployee(String name, String phone, int room,
                        Employee.ServiceId service) throws EmployeeAlreadyExistsException {
  if (this.employees.containsKey (name)) {
    throw new EmployeeAlreadyExistsException(name);
  }
  this.employees.put (name, new Employee(name, room, phone, service));
}`;
