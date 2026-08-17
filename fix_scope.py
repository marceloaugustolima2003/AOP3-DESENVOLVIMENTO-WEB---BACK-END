import sys

def main():
    with open('app.js', 'r') as f:
        content = f.read()

    lines = content.split('\n')

    # We need to move the new code that was appended at the end of the file inside the DOMContentLoaded listener.
    # The `})` at line 4271 was closing the DOMContentLoaded listener prematurely.

    # First, let's restore the `})` at the very end.

    # Actually wait, let's find the original `})` closing `DOMContentLoaded`.
    # It was at line 4271 (0-indexed 4270).

    if lines[4270].strip() == '})':
        print("Found DOMContentLoaded closure at line 4271. Removing it.")
        lines[4270] = ''

    # Check if the last line is `});` or similar.
    # The file originally ends with `;`
    if lines[-1].strip() == ';':
        lines[-1] = '});'
        print("Replaced trailing `;` with `});`")
    else:
        lines.append('});')
        print("Appended `});`")

    with open('app.js', 'w') as f:
        f.write('\n'.join(lines))

if __name__ == '__main__':
    main()
