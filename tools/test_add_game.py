from add_game import add_entry, description

PAGE = "const games=[\n {n:'A',i:'a_one'}\n];\nconst DT={\"a_one\":{}};\n"


def test_description_stops_at_next_field():
    for head, end in [("**Full description:**", "### Data safety"), ("**Full description (4000 max)**", "**Category:** x"), ("## Description", "## Next"), ("**Full description (4000 max)**", "**Screenshot captions** (same order)")]:
        assert description(f"**Short description:** no\n{head}\n\nHello\n\n**Play your way**\n• x\n\n{end}\nno") == "Hello\n\n**Play your way**\n• x"


def test_fenced_description_stops_at_closing_fence():
    assert description("**Full description (4000 max)**\n\n```text\nHello\n\nBye\n```\n\n**What's new**\n\n```text\nno\n```") == "Hello\n\nBye"


def test_add_entry_goes_first_and_escapes():
    out = add_entry(PAGE, dict(n="It's </script>", i="b"), {"desc": "</script>"})
    assert out.index("i:'b'") < out.index("i:'a_one'") and "</script>" not in out and '"b":' in out


def test_app_goes_into_apps_only():
    out = add_entry("const apps=[\n];\n" + PAGE, dict(i="b", tg=["No ads"]), {}, "apps")
    assert out.index("i:'b'") < out.index("const games") and 'tg:["No ads"]' in out


def test_duplicate_is_refused():
    try:
        add_entry(PAGE, dict(i="a_one"), {})
    except SystemExit:
        return
    assert False


if __name__ == "__main__":
    for name, f in list(globals().items()):
        if name.startswith("test_"): f()
    print("ok")
