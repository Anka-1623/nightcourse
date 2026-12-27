import { defineLesson } from '../types';

export default defineLesson({
  id: 112,
  title: 'Keep it together',
  summary: 'A struct bundles values that belong together. An enum names the choices.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
      learn: [
        {
          heading: 'Loose values get mixed up',
          body: [
            'A ticket has a seat and a kind. You could keep two tables, one for seats and one for kinds. But then sooner or later one of them gets updated and the other doesn’t, and seat 12 suddenly belongs to the wrong ticket.',
            'What belongs together should be stored together. And where only a few answers make sense, no others should be possible.',
            'Compact has a tool for each. They don’t make the contract do more, but they make many mistakes impossible.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Your own types',
      body: [
        'A ticket has a seat and a kind. A struct turns the two into one value that you can store and pass around.',
        'The kind is an enum: a short list of names, and nothing else is allowed.',
      ],
      code: 'enum Kind { STANDARD, STUDENT }\n\nstruct Ticket {\n  seat: Uint<16>,\n  kind: Kind,\n}',
      art: String.raw`
 «Ticket»
 +------------------+
 | seat   12        |
 | kind   STUDENT   |
 +------------------+

 «Kind»
   STANDARD | STUDENT`,
    },
    {
      learn: [
        {
          heading: 'struct: things that belong together',
          body: [
            'A ticket is a seat and a kind. With a struct you carry both around as one value.',
          ],
          code: 'struct Ticket {\n  seat: Uint<16>,\n  kind: Kind,\n}',
          notes: [
            ['Ticket', 'The name of your new type.'],
            ['seat: Uint<16>', 'A field: name, colon, type.'],
            ['kind: Kind', 'The type of a field can be one of your own.'],
          ],
        },
        {
          heading: 'enum: one out of a list',
          body: [
            'You could write the kind as a number, but who remembers what 1 stood for? An enum gives the choices names, and nothing else is allowed.',
          ],
          code: 'enum Kind { STANDARD, STUDENT }',
          notes: [
            ['Kind', 'The name of the type.'],
            ['Kind.STUDENT', 'That’s how you pick one.'],
          ],
        },
      ],
      kind: 'sort',
      prompt: 'struct or enum?',
      labels: ['struct', 'enum'],
      items: [
        ['A name together with its expiry date', 0],
        ['Open, closed or sold out', 1],
        ['An amount and who it goes to', 0],
        ['One of four directions', 1],
      ],
      explain: 'Several values at once: struct. One out of a list: enum.',
    },
    {
      learn: [
        {
          heading: 'Make one and store it',
          body: ['You build a ticket by giving every field a value.'],
          code: 'export circuit book(holder: Bytes<32>, seat: Uint<16>): [] {\n  «const t = Ticket { seat: seat, kind: Kind.STUDENT };»\n  tickets.insert(disclose(holder), disclose(t));\n}',
          notes: [
            ['seat: seat', 'On the left the field, on the right the input of the circuit.'],
            ['tickets.insert(…)', 'The whole ticket goes into the table, under the key holder.'],
          ],
        },
      ],
      kind: 'fill',
      prompt: 'Make a student ticket',
      code: '  const t = Ticket { seat: seat, ____: Kind.STUDENT };',
      options: ['kind', 'enum', 'ticket', 'value'],
      explain: 'You name each field and give it a value.',
    },
    {
      learn: [
        {
          heading: 'Book a seat',
          body: ['tickets is a Map: one ticket per holder.'],
          run: {
            bench: 'ticket-office',
            tasks: [
              {
                todo: 'Book seat 12 for Ana.',
                why: 'One value on the ledger, with both fields in it.',
                needs: [{ circuit: 'book', args: { holder: 0, seat: 12 } }],
              },
              {
                todo: 'Ask for Ana’s seat.',
                why: 'lookup() found the ticket, but only the number came back.',
                needs: [{ circuit: 'seatOf', args: { holder: 0 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'What does .seat do at the end?',
      code: '  return tickets.lookup(disclose(holder)).seat;',
      options: [
        'It takes one field out of the ticket',
        'It reserves a new seat',
        'It hides the other fields',
        'It counts the seats',
      ],
      explain: 'lookup gives you the whole ticket, .seat picks the number.',
    },
    {
      learn: [
        {
          heading: 'Build the ticket',
          body: ['Make a constant t: a Ticket with the seat from the input and the kind STUDENT.'],
          type: {
            code: 'export circuit book(holder: Bytes<32>, seat: Uint<16>): [] {\n  ____\n  tickets.insert(disclose(holder), disclose(t));\n}',
            answers: [
              'const t = Ticket { seat: seat, kind: Kind.STUDENT };',
              'const t = Ticket { kind: Kind.STUDENT, seat: seat };',
              'const t: Ticket = Ticket { seat: seat, kind: Kind.STUDENT };',
            ],
            explain: 'const gives a value a name. It can’t be changed afterwards.',
          },
        },
      ],
      kind: 'choice',
      prompt: 'What does everyone see after this line?',
      code: '  tickets.insert(disclose(holder), disclose(t));',
      options: [
        'Every field of the ticket',
        'Only the seat',
        'Only the kind',
        'Nothing, structs are private',
      ],
      explain: 'Disclosing a struct discloses all of it. Keep private fields out of it.',
    },
    {
      kind: 'choice',
      prompt: 'The show adds a third kind of ticket. Where does it go?',
      code: 'enum Kind { STANDARD, STUDENT }',
      options: [
        'Into the list of the enum, as a new name',
        'Into the seat number',
        'Into a second ledger',
        'Nowhere, an enum has two values',
      ],
      explain: 'An enum can have as many names as you list.',
    },
    {
      learn: [
        {
          heading: 'Define the ticket yourself',
          body: [
            'All the circuits in this lesson could only work because the type Ticket existed. Now you write it: this is where you decide what every ticket must have.',
            'Kind is already there in the line above. That’s why you can use it as the type of a field, just like Uint<16>.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Write the struct Ticket: seat is a Uint<16>, kind is a Kind',
      code: 'enum Kind { STANDARD, STUDENT }\n\n____',
      answers: [
        'struct Ticket {\n  seat: Uint<16>,\n  kind: Kind,\n}',
        'struct Ticket { seat: Uint<16>, kind: Kind }',
        'struct Ticket { seat: Uint<16>; kind: Kind; }',
        'struct Ticket { seat: Uint<16>; kind: Kind }',
        'struct Ticket { kind: Kind, seat: Uint<16> }',
        'struct Ticket { kind: Kind, seat: Uint<16>, }',
        'struct Ticket { kind: Kind; seat: Uint<16>; }',
      ],
      explain: 'Name first, then the type, with a comma after each field.',
    },
  ],
});
