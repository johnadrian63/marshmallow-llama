import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatList } from "./feature-chat-list";

describe("FeatureChatList", () => {
    let component: FeatureChatList;
    let fixture: ComponentFixture<FeatureChatList>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatList],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatList);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
