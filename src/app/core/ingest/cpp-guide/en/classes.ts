import type { VolumeGuide } from '../../guide';

export const CLASSES: VolumeGuide = {
  key: 'classes',
  title: 'C++ classes',
  summary:
    'Members, inheritance, virtual functions, access control, constructors, destructors and the copy and move operations.',
  objective:
    'Declare classes with members and inheritance, use virtual functions and know when and how objects are constructed, copied, moved and destroyed.',
  intro: [
    'Classes are the heart of C++: they bring data and functions together in a type, control who accesses what and define how objects are born, copied, moved and destroyed. This volume follows that order: the [declaration](cpp/language/class.html), [data members](cpp/language/data_members.html) and [member functions](cpp/language/member_functions.html), [inheritance](cpp/language/derived_class.html) with [virtual functions](cpp/language/virtual.html), [access control](cpp/language/access.html) and, finally, the special member functions.',
    'The special member functions need attention: the [default constructor](cpp/language/default_constructor.html), the [destructor](cpp/language/destructor.html), the [copy constructor](cpp/language/copy_constructor.html), the [copy assignment operator](cpp/language/as_operator.html) and the two move operations. The compiler writes some of them by itself, and understanding when it does is what the [rule of three/five/zero](cpp/language/rule_of_three.html), in the last volume, organizes. Read the [member initializer list](cpp/language/initializer_list.html) before the constructors.',
  ],
  cards: {
    'cpp/language/classes.html':
      'The overview of classes: members, special member functions and the pages in this volume.',
    'cpp/language/class.html':
      'Declaring a class: `class` and `struct`, members, forward declarations and local classes.',
    'cpp/language/union.html':
      'Unions: members that share the same space, the active member and unions with non-trivial members.',
    'cpp/language/injected-class-name.html':
      'Injected-class-name: the name of the class as seen from inside itself.',
    'cpp/language/data_members.html':
      'Data members: declaration, default member initializers and the order of members in memory.',
    'cpp/language/bit_field.html': 'Bit-fields: members with an exact number of bits.',
    'cpp/language/member_functions.html':
      'Member functions: `const` ones, ref-qualifiers and the C++23 explicit object parameter (`this auto&`).',
    'cpp/language/this.html':
      'The `this` pointer: the object of the call, inside a member function.',
    'cpp/language/static.html':
      '`static` members: data and functions of the class, shared by all its objects.',
    'cpp/language/nested_types.html':
      'Nested classes: a class declared inside another, and the access between them.',
    'cpp/language/derived_class.html':
      'Inheritance: base and derived classes, `public`, `protected` and `private` inheritance, and virtual base classes.',
    'cpp/language/using_declaration.html':
      'Using-declaration: bringing names from a namespace or a base class into the current scope.',
    'cpp/language/ebo.html':
      'Empty base optimization: an empty base class that takes no space in the derived object.',
    'cpp/language/virtual.html':
      "Virtual functions: the call that follows the object's dynamic type, the final overrider and the virtual destructor.",
    'cpp/language/abstract_class.html': 'Abstract classes and pure virtual functions (`= 0`).',
    'cpp/language/override.html':
      '`override` (C++11): the compiler checks that the function really overrides a virtual function of the base.',
    'cpp/language/final.html':
      '`final` (C++11): prevents a function from being overridden, or a class from being inherited.',
    'cpp/language/access.html':
      'Access specifiers: `public`, `protected` and `private`, for members and for inheritance.',
    'cpp/language/friend.html':
      '`friend`: giving an outside function or class access to the private members.',
    'cpp/language/initializer_list.html':
      'Constructors and the member initializer list: the real order in which bases and members are initialized.',
    'cpp/language/default_constructor.html':
      'Default constructor: the constructor with no arguments, and when the compiler declares one by itself.',
    'cpp/language/destructor.html':
      'Destructors: when they are called, the order of destruction and the virtual destructor.',
    'cpp/language/copy_constructor.html':
      'Copy constructor: how an object is constructed from another of the same type.',
    'cpp/language/as_operator.html':
      'Copy assignment operator: assigning one object to another that already exists.',
    'cpp/language/move_constructor.html':
      'Move constructor (C++11): constructing by taking the resources of an object that will no longer be used.',
    'cpp/language/move_assignment.html':
      'Move assignment operator (C++11): the assignment that moves instead of copying.',
    'cpp/language/converting_constructor.html':
      'Converting constructor: a constructor without `explicit`, which also works as an implicit conversion.',
    'cpp/language/explicit.html':
      '`explicit`: prevents a constructor or a conversion function from being used implicitly.',
  },
  quiz: [
    {
      prompt: 'What is the difference between `struct` and `class` in C++?',
      options: [
        'A `struct` cannot have functions',
        'Only the default access: `public` in a `struct`, `private` in a `class`, for members and base classes',
        'A `struct` cannot be inherited from',
        'A `class` cannot have public members',
      ],
      answer: 1,
      explanation:
        'Both keywords declare a class. The only difference is the default access of members and base classes: `public` with `struct`, `private` with `class`.',
      review: 'cpp/language/class.html',
    },
    {
      prompt: 'What is the value of `n`?',
      code: `struct Base {
    virtual const char* name() const { return "Base"; }
};
struct Derived : Base {
    const char* name() const override { return "Derived"; }
};

Derived d;
Base& b = d;
const char* n = b.name();`,
      options: [
        '`"Base"`',
        '`"Derived"`',
        'It does not compile: `b` is a `Base&`',
        'Undefined behavior',
      ],
      answer: 1,
      explanation:
        'Since `name` is virtual, a call through a reference (or a pointer) follows the object\'s dynamic type, which is `Derived`. Without `virtual`, the static type of the reference would apply, and `n` would be `"Base"`.',
      review: 'cpp/language/virtual.html',
    },
    {
      prompt: 'What happens when an `S` is constructed?',
      code: `struct S {
    int a;
    int b;
    S() : b(1), a(b + 1) {}
};`,
      options: [
        '`a` is 2 and `b` is 1',
        '`a` is initialized before `b` and reads `b` while it has no value yet',
        'A compile error: the list must follow the declaration order',
        '`a` and `b` are both 1',
      ],
      answer: 1,
      explanation:
        'Members are initialized in the order they are declared in the class, not in the order of the member initializer list. `a` comes first and reads `b` before it has a value. Compilers warn (`-Wreorder`): write the list in declaration order.',
      review: 'cpp/language/initializer_list.html',
    },
    {
      prompt: 'Why should a base class used polymorphically have a virtual destructor?',
      options: [
        'To take less memory',
        'Because without it, `delete` on a `Base*` that points to a derived object is undefined behavior',
        'Because otherwise the class cannot be inherited from',
        'So that the constructor is virtual too',
      ],
      answer: 1,
      explanation:
        "If the base destructor is not virtual, `delete p` (with `p` a `Base*` pointing to a `Derived`) is undefined behavior: in practice, only the base part is destroyed. With a virtual destructor, the derived class's destructor runs first and then the base's.",
      review: 'cpp/language/destructor.html',
    },
    {
      prompt: 'What can be said about `a` after the second line?',
      code: `std::string a = "text";
std::string b = std::move(a);`,
      options: [
        '`a` has been destroyed',
        '`a` is still valid, in an unspecified state, and can be given another value',
        '`a` and `b` share the same text',
        'Using `a` is always undefined behavior',
      ],
      answer: 1,
      explanation:
        '`std::move` only turns `a` into an xvalue, which makes the initialization pick the move constructor. Library types leave the source object in a valid but unspecified state: you can assign it a new value or destroy it, but not rely on its contents.',
      review: 'cpp/language/move_constructor.html',
    },
    {
      prompt: 'What happens with the last line?',
      code: `struct Shape {
    virtual double area() const = 0;
};

Shape s;`,
      options: [
        'It creates a `Shape` with area 0',
        'A compile error: you cannot create an object of an abstract class',
        'An error only at link time',
        'It creates a `Shape`, but calling `area` is undefined behavior',
      ],
      answer: 1,
      explanation:
        'A class with at least one pure virtual function (`= 0`) is abstract: it only serves as a base class, and declaring an object of it is a compile error. A derived class that overrides every pure virtual function can have objects.',
      review: 'cpp/language/abstract_class.html',
    },
  ],
};
