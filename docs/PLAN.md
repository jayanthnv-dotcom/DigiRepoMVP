# USE Network Digital Repository: Plan to Build the Full Web App

For: the USE Network team (no web-development background needed to read this)
Status: **for review, nothing built yet**

---

## 1. Goal

Turn the current prototype into a real, secure website for undergraduate science and maths faculty in India:
- Anyone can browse and download resources **without logging in**.
- To **contribute**, people must sign up.
- **Students** reach lab experiments only through links their teacher sends.
- A small **admin team** reviews contributions and manages people.

The current prototype keeps everything in each visitor's own browser. The new version stores everything online, in **Firebase** (Google's service), in project `digital-repository-43abc`.

---

## 2. Who can do what

| What | Visitor (not logged in) | Student | Educator | Manager | Super admin |
|---|:-:|:-:|:-:|:-:|:-:|
| See all pages, search, download public resources | ✅ | ✅ | ✅ | ✅ | ✅ |
| See faculty-only parts (answer keys, Materials Calculator, misconception alerts, teaching guidelines) | – | – | ✅ | ✅ | ✅ |
| Open a lab through a teacher's link (sees only what the teacher chose) | – | ✅ | ✅ | ✅ | ✅ |
| Create lab links for students | – | – | ✅ | ✅ | ✅ |
| Contribute a resource | – | – | ✅ | ✅ | ✅ |
| Write a testimonial | – | ✅ | ✅ | ✅ | ✅ |
| Review contributions and testimonials, pick "Resource of the week" | – | – | – | ✅ | ✅ |
| Give people roles (by email address) | – | – | – | – | ✅ |

**Sign up:** with email and password, or "Sign in with Google". Then one short profile form:
- **Educator:** name, institution, city, state, domain of teaching, teaching/research interests
- **Student:** name, institution, city, state, course, year

**Roles by email:** the super admin types someone's email and picks a role (manager, super admin). It takes effect the next time that person signs in.

---

## 3. New features (your suggestions)

| # | Feature | How it will work |
|---|---|---|
| 1 | **About** | A new "About" tab in the top menu, plus a short "About us" paragraph on the home page with a "Read more" link. |
| 2 | **Mobile** | Every page checked and fixed on phone and tablet sizes. The menu becomes a ☰ button on phones. |
| 3 | **Chatbot** | A small "Ask us" button at the bottom corner. It answers quick questions ("How do I contribute?", "Where are chemistry labs?") using only this website's own content. See decision D4. |
| 4 | **Contribute** | Its own tab in the top menu (no more scrolling). The page explains the 3 steps below. |
| 5 | **Testimonials** | On each resource page: "Did you use this? Tell others what worked." Shown only after a manager approves. Best ones can also appear on the home page. |
| 6 | **Resource of the week** | A highlighted card at the top of the home page. A manager picks it. The previous picks stay in a "Past highlights" list. |

### The contribute process (explained on the Contribute page)

```
1. Send an abstract  →  2. Manager reviews  →  3. Write the full resource  →  4. Manager reviews  →  5. Published
                           (approve / ask for                                    (approve / ask for
                            changes / decline)                                    changes / decline)
```

- The contributor gets an **email at every step** and can see the status on a "My contributions" page.
- Managers see a **review queue** with everything waiting for them.
- Published resources carry the **CC BY-SA 4.0** licence and the contributor's name.

### Student lab links

1. A teacher opens a lab, clicks **Share with students**, chooses which sections students see, and gets a link.
2. The teacher sends the link to the class (WhatsApp, email, LMS).
3. A student opens the link, **signs in once** (Google or email), and sees only those sections.
4. The teacher can see who opened it, and can **switch the link off** at any time.

Students can still browse all other public pages freely. Faculty-only parts are protected **on the server**, not just hidden on screen, so they can't be opened by guessing a web address.

---

## 4. How we will build it (the steps professionals follow)

1. **Two copies of the site:** a **test** project (for trying things) and the **live** project (`digital-repository-43abc`). Nothing goes live until you approve it on the test copy.
2. **Small steps (phases).** After each phase you get: what changed in plain words, a checklist to try, and screenshots.
3. **Every change is saved in GitHub** on a separate branch, so it can be undone.
4. **Automatic tests** check the security rules (for example, "a student cannot read answer keys") before anything goes live.

### Phases

| Phase | What | You can try |
|---|---|---|
| 0 | **Setup:** connect the site to Firebase, register the web app, turn on email and Google sign-in, create the database in Mumbai, lock everything down by default | Nothing visible yet |
| 1 | **Accounts:** sign up/in, profile forms, roles, admin page to give roles by email | Sign up as an educator and as a student |
| 2 | **Resources online:** move the sample resources and files into the database, protect faculty-only parts | Browse and download without logging in |
| 3 | **Contribute:** Contribute tab, 3-step process, review queue, emails | Submit an abstract, approve it as a manager |
| 4 | **Student lab links:** create, open, switch off | Send yourself a link and open it as a student |
| 5 | **About, testimonials, resource of the week, mobile fixes** | Check on your phone |
| 6 | **Chatbot** | Ask it questions |
| 7 | **Safety check and launch:** privacy policy, terms, backups, final security review, go live | Final walk-through |

---

## 5. Security and privacy

- **Sign-in handled by Firebase/Google.** We never see or store passwords.
- **Email must be verified** before someone can contribute.
- **Database rules lock everything by default.** Each kind of data is opened only to the roles in the table above, and tested automatically.
- **Admins sign in with Google and 2-step verification.**
- **Uploads:** only allowed file types (PDF, images, videos, documents) and size limits. Uploads stay private until approved.
- **Spam protection:** Firebase App Check (a hidden "are you a robot?" check) on sign-up and forms.
- **Data stays in India:** the database is in the Mumbai region (asia-south1).
- **Privacy:** a privacy policy and terms page written for India's data protection law (DPDP Act 2023). We collect only the profile fields listed above. Users can ask for their account to be deleted.
- **Backups:** automatic daily database backups.
- **Activity log:** a record of what admins approve, decline, or change.
- **Cost alerts:** an email alert if monthly costs pass a limit you set.

---

## 6. Decisions we need from you

| # | Question | Our suggestion |
|---|---|---|
| D1 | **Firebase pay-as-you-go plan ("Blaze").** File uploads, automatic emails and the chatbot need it. It needs a card, but a small site like this usually stays inside the free allowance. | **Yes**, with a cost alert at ₹500/month |
| D2 | **Who counts as an educator?** Anyone who signs up as one gets the answer keys. | Educators get access straight away. Managers can remove access if misused. (Option: managers approve each educator first.) |
| D3 | **Must students sign in to open a teacher's link?** | **Yes**: links can't be forwarded to strangers, and teachers see who opened them |
| D4 | **Chatbot type** | Start with an AI helper that answers **only from this website's content** (small cost per question, daily limit). Option: a free, simpler FAQ bot. |
| D5 | **Test copy:** may we create a second Firebase project for testing? | **Yes** |
| D6 | **Can students contribute resources?** | No, educators only. Students can write testimonials. |
| D7 | **Who are the first super admins?** | Please give 1–2 email addresses |

---

## 7. What I need from you to start Phase 0

1. Sign in to Firebase (the link is in the chat), so I can register the web app in `digital-repository-43abc`.
2. Your answers to D1–D7.
